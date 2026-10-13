import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { canPublishForumPost } from "./forum-publication";
import { createClient } from "@supabase/supabase-js";

const scopeTypes = ["iol_brand", "iol_manufacturer", "centre", "location", "general"] as const;
const TRUST_COOKIE = "fv_trust";
const TRUST_DAYS = 30;

export const forumPostSchema = z.object({
  scopeType: z.enum(scopeTypes),
  scopeSlug: z.string().trim().min(1).max(80).regex(/^[a-z0-9-]+$/i),
  scopeTitle: z.string().trim().min(2).max(160),
  parentId: z.string().uuid().nullable().optional(),
  authorName: z.string().trim().min(2, "Enter your name").max(60),
  email: z.string().trim().email("Enter a valid email").max(120),
  mobile: z.string().regex(/^[6-9][0-9]{9}$/, "Enter a valid 10-digit Indian mobile number"),
  city: z.string().trim().max(60).optional(),
  body: z.string().trim().min(4, "Please write a longer message").max(2000, "Message too long"),
  sourcePath: z.string().trim().min(1).max(200).regex(/^\/[a-z0-9/_-]*$/i),
  website: z.string().max(0),
  startedAt: z.number().int().positive(),
});

export type ForumPostInput = z.input<typeof forumPostSchema>;

async function getFingerprint() {
  const { getRequest } = await import("@tanstack/react-start/server");
  const request = getRequest();
  const fwd = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = fwd || request.headers.get("cf-connecting-ip") || "unknown";
  const ua = request.headers.get("user-agent")?.slice(0, 200) || "unknown";
  const bytes = new TextEncoder().encode(`${ip}|${ua}`);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
}

async function getOrSetTrustCookie() {
  const { getCookie, setCookie } = await import("@tanstack/react-start/server");
  let token = getCookie(TRUST_COOKIE);
  if (!token) {
    token = crypto.randomUUID().replace(/-/g, "");
    setCookie(TRUST_COOKIE, token, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 365, // identifier cookie; verification is per-email
    });
  }
  return token;
}

function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

async function publishPost(supabaseAdmin: any, postId: string, threadId: string) {
  await supabaseAdmin
    .from("forum_posts")
    .update({
      status: "pending_verification",
      verified_at: new Date().toISOString(),
      verification_token: null,
      otp_code: null,
      otp_expires_at: null,
    })
    .eq("id", postId);

  const countResult = await supabaseAdmin
    .from("forum_posts")
    .select("id", { count: "exact", head: true })
    .eq("thread_id", threadId)
    .eq("status", "published")
    .not("verified_at", "is", null);
  await supabaseAdmin
    .from("forum_threads")
    .update({ post_count: countResult.count ?? 0, last_post_at: new Date().toISOString() })
    .eq("id", threadId);
}

export const submitForumPost = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => forumPostSchema.parse(input))
  .handler(async ({ data }) => {
    const elapsed = Date.now() - data.startedAt;
    if (elapsed < 1500 || elapsed > 86_400_000) throw new Error("Please reopen the form and try again.");

    const fp = await getFingerprint();
    const browserToken = await getOrSetTrustCookie();
    const email = data.email.toLowerCase();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    // Rate limit: max 8 posts/hour per fingerprint, 4/hour per mobile
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const [byFp, byMobile] = await Promise.all([
      supabaseAdmin.from("forum_posts").select("id", { count: "exact", head: true }).eq("request_fingerprint", fp).gte("created_at", oneHourAgo),
      supabaseAdmin.from("forum_posts").select("id", { count: "exact", head: true }).eq("author_mobile", data.mobile).gte("created_at", oneHourAgo),
    ]);
    if (byFp.error || byMobile.error) throw new Error("Could not submit. Please try again.");
    if ((byFp.count ?? 0) >= 8 || (byMobile.count ?? 0) >= 4) {
      throw new Error("You're posting too often. Please wait a few minutes.");
    }

    // Upsert thread
    let threadId: string;
    const existing = await supabaseAdmin.from("forum_threads").select("id").eq("scope_type", data.scopeType).eq("scope_slug", data.scopeSlug).maybeSingle();
    if (existing.error) throw new Error("Could not load discussion.");
    if (existing.data) {
      threadId = existing.data.id;
    } else {
      const inserted = await supabaseAdmin.from("forum_threads").insert({
        scope_type: data.scopeType, scope_slug: data.scopeSlug, title: data.scopeTitle,
      }).select("id").single();
      if (inserted.error || !inserted.data) throw new Error("Could not create discussion.");
      threadId = inserted.data.id;
    }

    if (data.parentId) {
      const parent = await supabaseAdmin.from("forum_posts").select("id, thread_id").eq("id", data.parentId).maybeSingle();
      if (parent.error || !parent.data || parent.data.thread_id !== threadId) throw new Error("Reply target not found.");
    }

    // Trusted-browser shortcut: if this email + browser is verified and not expired, skip verification
    const trust = await supabaseAdmin
      .from("verified_identities")
      .select("id, expires_at")
      .eq("email", email)
      .eq("browser_token", browserToken)
      .gt("expires_at", new Date().toISOString())
      .maybeSingle();
    const trusted = Boolean(trust.data);

    const token = crypto.randomUUID().replace(/-/g, "");
    const otp = generateOtp();
    const otpExpires = new Date(Date.now() + 30 * 60 * 1000).toISOString();

    const inserted = await supabaseAdmin.from("forum_posts").insert({
      thread_id: threadId,
      parent_id: data.parentId ?? null,
      author_name: data.authorName,
      author_email: email,
      author_mobile: data.mobile,
      author_city: data.city || null,
      body: data.body,
      request_fingerprint: fp,
      source_path: data.sourcePath,
      status: "pending_verification",
      editorial_approved: false,
      verification_token: trusted ? null : token,
      otp_code: trusted ? null : otp,
      otp_expires_at: trusted ? null : otpExpires,
      verified_at: trusted ? new Date().toISOString() : null,
    }).select("id").single();
    if (inserted.error || !inserted.data) throw new Error("Could not submit your post.");

    if (trusted) {
      await publishPost(supabaseAdmin, inserted.data.id, threadId);
      return { success: true as const, verified: true as const };
    }

    // Verification delivery is not configured: never reveal the secret code or
    // claim it was emailed. Keep the submission private for moderation.
    return {
      success: true as const,
      verified: false as const,
      requiresVerification: true as const,
      postId: inserted.data.id,
      otpExpiresAt: otpExpires,
    };
  });

const otpVerifySchema = z.object({
  postId: z.string().uuid(),
  otp: z.string().regex(/^[0-9]{6}$/, "Enter the 6-digit code"),
});

async function markIdentityTrusted(supabaseAdmin: any, email: string, browserToken: string) {
  const expires = new Date(Date.now() + TRUST_DAYS * 24 * 60 * 60 * 1000).toISOString();
  await supabaseAdmin
    .from("verified_identities")
    .upsert({ email, browser_token: browserToken, expires_at: expires }, { onConflict: "email,browser_token" });
}

export const verifyForumPostByOtp = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => otpVerifySchema.parse(input))
  .handler(async ({ data }) => {
    throw new Error("Email verification is unavailable until delivery is configured. Your post remains private.");
    /*
    const browserToken = await getOrSetTrustCookie();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const post = await supabaseAdmin
      .from("forum_posts")
      .select("id, thread_id, author_email, status, otp_code, otp_expires_at, verified_at")
      .eq("id", data.postId)
      .maybeSingle();
    if (post.error || !post.data) throw new Error("Post not found.");
    if (post.data.verified_at) return { success: true as const, alreadyVerified: true as const };
    if (post.data.status !== "pending_verification") throw new Error("This post is no longer awaiting verification.");
    if (!post.data.otp_code || !post.data.otp_expires_at) throw new Error("Verification expired. Please post again.");
    if (new Date(post.data.otp_expires_at).getTime() < Date.now()) throw new Error("Code expired. Please post again.");
    if (post.data.otp_code !== data.otp) throw new Error("Incorrect code. Please try again.");

    await publishPost(supabaseAdmin, post.data.id, post.data.thread_id);
    if (post.data.author_email) await markIdentityTrusted(supabaseAdmin, post.data.author_email, browserToken);
    return { success: true as const };
    */
  });

const tokenVerifySchema = z.object({ token: z.string().min(8).max(80) });

export const verifyForumPostByToken = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => tokenVerifySchema.parse(input))
  .handler(async ({ data }) => {
    return { success: false as const, alreadyVerified: false, message: "Email verification is unavailable until delivery is configured. Your post remains private." };
    /*
    const browserToken = await getOrSetTrustCookie();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const post = await supabaseAdmin
      .from("forum_posts")
      .select("id, thread_id, author_email, status, otp_expires_at, verified_at")
      .eq("verification_token", data.token)
      .maybeSingle();
    if (post.error || !post.data) {
      // Token may have been cleared after successful verification — treat as success-ish.
      return { success: false as const, message: "This verification link is no longer valid." };
    }
    if (post.data.verified_at) return { success: true as const, alreadyVerified: true as const };
    if (post.data.otp_expires_at && new Date(post.data.otp_expires_at).getTime() < Date.now()) {
      return { success: false as const, message: "Link expired. Please post again." };
    }
    await publishPost(supabaseAdmin, post.data.id, post.data.thread_id);
    if (post.data.author_email) await markIdentityTrusted(supabaseAdmin, post.data.author_email, browserToken);
    return { success: true as const };
    */
  });

const listSchema = z.object({ limit: z.number().int().min(1).max(50).optional() });

export const listRecentThreads = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => listSchema.parse(input ?? {}))
  .handler(async ({ data }) => {
    const client = createClient(process.env["SUPABASE_URL"]!, process.env["SUPABASE_PUBLISHABLE_KEY"]!, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: (input, init) => { const headers = new Headers(init?.headers); const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!; if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization"); headers.set("apikey", key); return fetch(input, { ...init, headers }); } },
    });
    const { data: rows, error } = await client
      .from("forum_threads")
      .select("id, scope_type, scope_slug, title, post_count, last_post_at, created_at")
      .order("last_post_at", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false })
      .limit(data.limit ?? 30);
    if (error) throw new Error("Could not load discussions.");
    const counts = await client.from("forum_posts").select("thread_id, status, verified_at, editorial_approved");
    if (counts.error) throw new Error("Could not load discussions.");
    return (rows ?? []).map(row => ({ ...row, post_count: (counts.data ?? []).filter(post => post.thread_id === row.id && canPublishForumPost(post)).length, last_post_at: null }));
  });

const threadSchema = z.object({
  scopeType: z.enum(scopeTypes),
  scopeSlug: z.string().trim().min(1).max(80).regex(/^[a-z0-9-]+$/i),
});

export const getThreadWithPosts = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => threadSchema.parse(input))
  .handler(async ({ data }) => {
    const client = createClient(process.env["SUPABASE_URL"]!, process.env["SUPABASE_PUBLISHABLE_KEY"]!, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: (input, init) => { const headers = new Headers(init?.headers); const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!; if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization"); headers.set("apikey", key); return fetch(input, { ...init, headers }); } },
    });
    const thread = await client.from("forum_threads").select("id, scope_type, scope_slug, title, post_count, last_post_at, created_at").eq("scope_type", data.scopeType).eq("scope_slug", data.scopeSlug).maybeSingle();
    if (thread.error) throw new Error("Could not load discussion.");
    if (!thread.data) return { thread: null, posts: [] as Array<{ id: string; parent_id: string | null; author_name: string; author_city: string | null; body: string; created_at: string }> };
    const posts = await client
      .from("forum_posts")
      .select("id, parent_id, author_name, author_city, body, created_at")
      .eq("thread_id", thread.data.id)
      .eq("status", "published")
      .eq("editorial_approved", true)
      .not("verified_at", "is", null)
      .order("created_at", { ascending: true });
    if (posts.error) throw new Error("Could not load posts.");
    return { thread: { ...thread.data, post_count: posts.data?.length ?? 0, last_post_at: posts.data?.at(-1)?.created_at ?? null }, posts: posts.data ?? [] };
  });

const reportSchema = z.object({ postId: z.string().uuid(), reason: z.string().trim().max(300).optional() });

export const reportForumPost = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => reportSchema.parse(input))
  .handler(async ({ data }) => {
    const fp = await getFingerprint();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const insert = await supabaseAdmin.from("forum_reports").insert({ post_id: data.postId, request_fingerprint: fp, reason: data.reason ?? null });
    if (insert.error && !String(insert.error.message).toLowerCase().includes("duplicate")) {
      throw new Error("Could not submit report.");
    }
    const count = await supabaseAdmin.from("forum_reports").select("id", { count: "exact", head: true }).eq("post_id", data.postId);
    await supabaseAdmin.from("forum_posts").update({ reports_count: count.count ?? 0 }).eq("id", data.postId);
    return { success: true as const };
  });
