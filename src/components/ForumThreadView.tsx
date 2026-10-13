import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Flag, MessageCircle, Reply } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getThreadWithPosts, reportForumPost } from "@/lib/forum.functions";
import { ForumPostForm } from "./ForumPostForm";
import type { ForumScope } from "@/lib/forum-scope";

type Props = { scope: ForumScope; compact?: boolean };

export function ForumThreadView({ scope, compact }: Props) {
  const qc = useQueryClient();
  const key = ["forum-thread", scope.scopeType, scope.scopeSlug];
  const { data, isLoading } = useQuery({
    queryKey: key,
    queryFn: () => getThreadWithPosts({ data: { scopeType: scope.scopeType, scopeSlug: scope.scopeSlug } }),
  });
  const refresh = () => qc.invalidateQueries({ queryKey: key });
  const [replyTo, setReplyTo] = useState<string | null>(null);

  const posts = data?.posts ?? [];
  const byParent = new Map<string | null, typeof posts>();
  for (const p of posts) {
    const k = p.parent_id;
    const arr = byParent.get(k) ?? [];
    arr.push(p);
    byParent.set(k, arr);
  }
  const roots = byParent.get(null) ?? [];

  return (
    <div className="grid gap-4">
      <div className="border-l-4 border-primary bg-secondary p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-primary">{scope.contextLabel}</p>
        <h3 className="mt-1 text-lg font-semibold text-foreground">{scope.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">Educational questions only. No provider or product endorsements, ratings, promotional outcomes, referral offers or identifying medical records. Email verification and editorial review are required before public display.</p>
        <p className="mt-1 text-sm text-muted-foreground flex items-center gap-1.5"><MessageCircle className="h-4 w-4" />{posts.length} {posts.length === 1 ? "post" : "posts"}</p>
      </div>

      <div className="border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
        <p className="mb-3 text-sm font-medium text-foreground">Start a new post</p>
        <ForumPostForm scope={scope} onPosted={refresh} compact={compact} />
      </div>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Loading discussion…</p>
      ) : roots.length === 0 ? (
        <p className="border border-dashed border-border p-6 text-center text-sm text-muted-foreground">No approved educational posts in this discussion.</p>
      ) : (
        <ul className="grid gap-3">
          {roots.map((p) => (
            <li key={p.id} className="border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
              <PostBody post={p} onReport={refresh} />
              <Button variant="ghost" size="sm" className="mt-2 h-8" onClick={() => setReplyTo(replyTo === p.id ? null : p.id)}>
                <Reply className="h-3.5 w-3.5" /> Reply
              </Button>
              {replyTo === p.id && (
                <div className="mt-3 border-t border-border pt-3">
                  <ForumPostForm scope={scope} parentId={p.id} onPosted={() => { setReplyTo(null); refresh(); }} compact />
                </div>
              )}
              {(byParent.get(p.id) ?? []).length > 0 && (
                <ul className="mt-3 grid gap-2 border-l-2 border-border pl-3">
                  {(byParent.get(p.id) ?? []).map((r) => (
                    <li key={r.id} className="rounded-lg bg-muted/40 p-3">
                      <PostBody post={r} onReport={refresh} />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function PostBody({ post, onReport }: { post: { id: string; author_name: string; author_city: string | null; body: string; created_at: string }; onReport: () => void }) {
  const [reported, setReported] = useState(false);
  const onReportClick = async () => {
    if (reported) return;
    try { await reportForumPost({ data: { postId: post.id } }); setReported(true); onReport(); } catch { /* ignore */ }
  };
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-sm font-semibold text-foreground">
          {post.author_name}
          {post.author_city && <span className="ml-2 text-xs font-normal text-muted-foreground">{post.author_city}</span>}
        </p>
        <time className="text-xs text-muted-foreground">{new Date(post.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</time>
      </div>
      <p className="mt-2 whitespace-pre-wrap text-sm text-foreground">{post.body}</p>
      <button type="button" onClick={onReportClick} disabled={reported} className="mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive disabled:opacity-50">
        <Flag className="h-3 w-3" />{reported ? "Reported" : "Report"}
      </button>
    </div>
  );
}
