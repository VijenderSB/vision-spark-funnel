import { pageMeta } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { EyeOff, Eye, Trash2, ShieldAlert, LogOut, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { listAdminPosts, setPostStatus, deleteAdminPost, checkIsAdmin, adminVerifyPost } from "@/lib/forum-admin.functions";
import { supabase } from "@/integrations/supabase/client";
import { AdminLeadEnquiries } from "@/components/AdminLeadEnquiries";

export const Route = createFileRoute("/_authenticated/admin/forum")({
  head: () => ({ ...pageMeta("Forum Editorial Review | CataractRx", "Authorised moderation of educational cataract discussions.", "/admin/forum"), meta: [...pageMeta("Forum Editorial Review | CataractRx", "Authorised moderation of educational cataract discussions.", "/admin/forum").meta, { name: "robots", content: "noindex" }] }),
  component: AdminForum,
});

function AdminForum() {
  const qc = useQueryClient();
  const [filter, setFilter] = useState<"all" | "pending" | "published" | "hidden" | "reported">("all");

  const { data: adminCheck, isLoading: checking } = useQuery({
    queryKey: ["is-admin"],
    queryFn: () => checkIsAdmin(),
  });

  const isAdmin = adminCheck?.isAdmin ?? false;

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ["admin-posts", filter],
    queryFn: () => listAdminPosts({ data: { status: filter } }),
    enabled: isAdmin,
  });

  const refresh = () => qc.invalidateQueries({ queryKey: ["admin-posts"] });

  const handleHide = async (id: string, current: string) => {
    await setPostStatus({ data: { postId: id, status: current === "hidden" ? "published" : "hidden" } });
    refresh();
  };
  const handleDelete = async (id: string) => {
    if (!confirm("Delete this post permanently?")) return;
    await deleteAdminPost({ data: { postId: id } });
    refresh();
  };
  const handleVerify = async (id: string) => {
    await adminVerifyPost({ data: { postId: id } });
    refresh();
  };
  const signOut = async () => {
    await supabase.auth.signOut();
    window.location.replace("/auth");
  };

  if (checking) return <main className="mx-auto max-w-5xl px-4 py-10">Loading…</main>;

  if (!isAdmin) {
    return (
      <main className="mx-auto max-w-xl px-4 py-12 sm:px-6">
        <div className="border border-destructive/30 bg-destructive/5 p-6 text-center">
          <ShieldAlert className="mx-auto h-10 w-10 text-destructive" />
          <h1 className="mt-3 text-lg font-semibold text-foreground">Admin access required</h1>
          <p className="mt-2 text-sm text-muted-foreground">Your account is signed in but doesn't have the admin role yet. Send your email to the site owner to be granted access.</p>
          <Button variant="outline" size="sm" className="mt-4" onClick={signOut}><LogOut className="h-4 w-4" />Sign out</Button>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Forum moderation</h1>
          <p className="text-sm text-muted-foreground">Review for advertising, endorsements, medical misinformation and personal data before approving verified posts. Synthetic sample questions cannot be published as patients.</p>
        </div>
        <Button variant="outline" size="sm" onClick={signOut}><LogOut className="h-4 w-4" />Sign out</Button>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {(["all", "pending", "reported", "published", "hidden"] as const).map((f) => (
          <Button key={f} size="sm" variant={filter === f ? "default" : "outline"} onClick={() => setFilter(f)}>
            {f[0].toUpperCase() + f.slice(1)}
          </Button>
        ))}
      </div>

      {isLoading ? (
        <p className="mt-6 text-sm text-muted-foreground">Loading posts…</p>
      ) : posts.length === 0 ? (
        <p className="mt-6 rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">No posts in this view.</p>
      ) : (
        <ul className="mt-5 grid gap-3">
          {posts.map((p: any) => (
            <li key={p.id} className="border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">
                    {p.author_name}
                    {p.author_email && <span className="ml-2 text-xs font-normal text-muted-foreground">· {p.author_email}</span>}
                    <span className="ml-2 text-xs font-normal text-muted-foreground">· {p.author_mobile}</span>
                    {p.author_city && <span className="ml-2 text-xs font-normal text-muted-foreground">{p.author_city}</span>}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {p.forum_threads?.title} · {new Date(p.created_at).toLocaleString("en-IN")}
                    {p.reports_count > 0 && <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-destructive/10 px-2 py-0.5 text-destructive">⚑ {p.reports_count} reports</span>}
                    {p.status === "hidden" && <span className="ml-2 inline-flex items-center rounded-full bg-muted px-2 py-0.5">Hidden</span>}
                    {!p.editorial_approved && <span className="ml-2 inline-flex items-center rounded-full bg-secondary px-2 py-0.5">Awaiting editorial review{!p.verified_at ? " and email verification" : ""}</span>}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {!p.editorial_approved && p.verified_at && !p.request_fingerprint?.startsWith("seed-fingerprint-") && (
                    <Button size="sm" variant="default" onClick={() => handleVerify(p.id)}><MailCheck className="h-3.5 w-3.5" />Approve educational post</Button>
                  )}
                  {p.status !== "pending_verification" && (
                    <Button size="sm" variant="outline" onClick={() => handleHide(p.id, p.status)}>
                      {p.status === "hidden" ? <><Eye className="h-3.5 w-3.5" />Restore</> : <><EyeOff className="h-3.5 w-3.5" />Hide</>}
                    </Button>
                  )}
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(p.id)}><Trash2 className="h-3.5 w-3.5" />Delete</Button>
                </div>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm text-foreground">{p.body}</p>
            </li>
          ))}
        </ul>
      )}
      <AdminLeadEnquiries />
    </main>
  );
}
