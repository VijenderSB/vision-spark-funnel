import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const scopeTypes = ["iol_brand", "iol_manufacturer", "centre", "location", "general"] as const;

export const forumPostSchema = z.object({
  scopeType: z.enum(scopeTypes),
  scopeSlug: z.string().trim().min(1).max(80).regex(/^[a-z0-9-]+$/i),
  scopeTitle: z.string().trim().min(2).max(160),
  parentId: z.string().uuid().nullable().optional(),
  authorName: z.string().trim().min(2, "Enter your name").max(60),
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

export const submitForumPost = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => forumPostSchema.parse(input))
  .handler(async ({ data }) => {
    const elapsed = Date.now() - data.startedAt;
    if (elapsed < 1500 || elapsed > 86_400_000) throw new Error("Please reopen the form and try again.");

    const fp = await getFingerprint();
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

    const { error: postError } = await supabaseAdmin.from("forum_posts").insert({
      thread_id: threadId,
      parent_id: data.parentId ?? null,
      author_name: data.authorName,
      author_mobile: data.mobile,
      author_city: data.city || null,
      body: data.body,
      request_fingerprint: fp,
      source_path: data.sourcePath,
    });
    if (postError) throw new Error("Could not submit your post.");

    // Update thread counters (best-effort)
    const countResult = await supabaseAdmin.from("forum_posts").select("id", { count: "exact", head: true }).eq("thread_id", threadId).eq("status", "published");
    await supabaseAdmin.from("forum_threads").update({
      post_count: countResult.count ?? 0,
      last_post_at: new Date().toISOString(),
    }).eq("id", threadId);

    return { success: true as const };
  });

const listSchema = z.object({ limit: z.number().int().min(1).max(50).optional() });

export const listRecentThreads = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => listSchema.parse(input ?? {}))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: rows, error } = await supabaseAdmin
      .from("forum_threads")
      .select("id, scope_type, scope_slug, title, post_count, last_post_at, created_at")
      .order("last_post_at", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false })
      .limit(data.limit ?? 30);
    if (error) throw new Error("Could not load discussions.");
    return rows ?? [];
  });

const threadSchema = z.object({
  scopeType: z.enum(scopeTypes),
  scopeSlug: z.string().trim().min(1).max(80).regex(/^[a-z0-9-]+$/i),
});

export const getThreadWithPosts = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => threadSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const thread = await supabaseAdmin.from("forum_threads").select("id, scope_type, scope_slug, title, post_count, last_post_at, created_at").eq("scope_type", data.scopeType).eq("scope_slug", data.scopeSlug).maybeSingle();
    if (thread.error) throw new Error("Could not load discussion.");
    if (!thread.data) return { thread: null, posts: [] as Array<{ id: string; parent_id: string | null; author_name: string; author_city: string | null; body: string; created_at: string }> };
    const posts = await supabaseAdmin.from("forum_posts").select("id, parent_id, author_name, author_city, body, created_at").eq("thread_id", thread.data.id).eq("status", "published").order("created_at", { ascending: true });
    if (posts.error) throw new Error("Could not load posts.");
    return { thread: thread.data, posts: posts.data ?? [] };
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
