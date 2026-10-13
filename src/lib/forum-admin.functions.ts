import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

async function assertAdmin(ctx: { supabase: any; userId: string }) {
  const { data, error } = await ctx.supabase.rpc("has_role", { _user_id: ctx.userId, _role: "admin" });
  if (error || !data) throw new Error("Forbidden");
}

export const listAdminPosts = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ status: z.enum(["all", "published", "hidden", "reported", "pending"]).optional() }).parse(input ?? {}))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    let q = supabaseAdmin.from("forum_posts").select("id, thread_id, author_name, author_email, author_mobile, author_city, body, status, verified_at, editorial_approved, request_fingerprint, reports_count, source_path, created_at, forum_threads(scope_type, scope_slug, title)").order("created_at", { ascending: false }).limit(200);
    if (data.status === "published") q = q.eq("status", "published").eq("editorial_approved", true).not("verified_at", "is", null);
    else if (data.status === "hidden") q = q.eq("status", "hidden");
    else if (data.status === "pending") q = q.eq("editorial_approved", false).neq("status", "hidden");
    else if (data.status === "reported") q = q.gt("reports_count", 0);
    const { data: rows, error } = await q;
    if (error) throw new Error("Could not load posts.");
    return rows ?? [];
  });

export const adminVerifyPost = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ postId: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const post = await supabaseAdmin.from("forum_posts").select("id, thread_id, verified_at, submission_consent_at, request_fingerprint").eq("id", data.postId).maybeSingle();
    if (post.error || !post.data) throw new Error("Post not found.");
    if (!post.data.submission_consent_at) throw new Error("Recorded submission consent is required before publication.");
    if (!post.data.verified_at) throw new Error("Email verification is required before publication. Delivery is not yet configured.");
    if (post.data.request_fingerprint.startsWith("seed-fingerprint-")) throw new Error("Synthetic sample questions must not be published as patient posts.");
    const approval = await supabaseAdmin.from("forum_posts").update({
      status: "published",
      editorial_approved: true,
      verification_token: null,
      otp_code: null,
      otp_expires_at: null,
    }).eq("id", data.postId);
    if (approval.error) throw new Error("Could not approve the post.");
    const countResult = await supabaseAdmin.from("forum_posts").select("id", { count: "exact", head: true }).eq("thread_id", post.data.thread_id).eq("status", "published").eq("editorial_approved", true).not("verified_at", "is", null);
    await supabaseAdmin.from("forum_threads").update({ post_count: countResult.count ?? 0, last_post_at: new Date().toISOString() }).eq("id", post.data.thread_id);
    return { success: true as const };
  });

export const setPostStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ postId: z.string().uuid(), status: z.enum(["published", "hidden"]) }).parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    if (data.status === "published") {
      const post = await supabaseAdmin.from("forum_posts").select("verified_at, editorial_approved, submission_consent_at, request_fingerprint").eq("id", data.postId).maybeSingle();
      if (post.error || !post.data?.verified_at || !post.data.editorial_approved || !post.data.submission_consent_at || post.data.request_fingerprint.startsWith("seed-fingerprint-")) throw new Error("Verified email and editorial approval are required. Synthetic samples cannot be restored.");
    }
    const { error } = await supabaseAdmin.from("forum_posts").update({ status: data.status }).eq("id", data.postId);
    if (error) throw new Error("Could not update post.");
    return { success: true as const };
  });

export const deleteAdminPost = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => z.object({ postId: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("forum_posts").delete().eq("id", data.postId);
    if (error) throw new Error("Could not delete post.");
    return { success: true as const };
  });

export const checkIsAdmin = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    return { isAdmin: Boolean(data) };
  });
