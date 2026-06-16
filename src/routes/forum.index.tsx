import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { MessageSquareText, MessageCircle, ArrowRight } from "lucide-react";
import { listRecentThreads } from "@/lib/forum.functions";
import { scopeLabels, type ScopeType } from "@/lib/forum-scope";
import { ForumPostForm } from "@/components/ForumPostForm";

export const Route = createFileRoute("/forum/")({
  component: ForumIndex,
});

function ForumIndex() {
  const { data: threads = [], isLoading } = useQuery({
    queryKey: ["forum-threads-recent"],
    queryFn: () => listRecentThreads({ data: {} }),
  });

  const grouped = new Map<ScopeType, typeof threads>();
  for (const t of threads) {
    const arr = grouped.get(t.scope_type as ScopeType) ?? [];
    arr.push(t);
    grouped.set(t.scope_type as ScopeType, arr);
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><MessageSquareText className="h-6 w-6" /></div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Patient Forum</h1>
          <p className="text-sm text-muted-foreground">Ask anything about cataract surgery, IOLs and pricing. Posts are anonymous — your mobile stays private.</p>
        </div>
      </div>

      <section className="mt-8 rounded-2xl border border-border bg-card p-5">
        <h2 className="text-lg font-semibold text-foreground">Start a general discussion</h2>
        <p className="mt-1 text-sm text-muted-foreground">Looking for IOL or centre specific advice? Open the page and use the chat widget bottom-right to post in context.</p>
        <div className="mt-4">
          <ForumPostForm scope={{ scopeType: "general", scopeSlug: "all", title: "General cataract & IOL discussion", contextLabel: "General" }} />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-foreground">Recent discussions</h2>
        {isLoading ? (
          <p className="mt-4 text-sm text-muted-foreground">Loading…</p>
        ) : threads.length === 0 ? (
          <p className="mt-4 rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">No discussions yet. Be the first to post above.</p>
        ) : (
          <div className="mt-4 grid gap-6">
            {Array.from(grouped.entries()).map(([type, list]) => (
              <div key={type}>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">{scopeLabels[type]}</h3>
                <ul className="grid gap-2">
                  {list.map((t) => (
                    <li key={t.id}>
                      <Link to="/forum/$scopeType/$scopeSlug" params={{ scopeType: t.scope_type, scopeSlug: t.scope_slug }} className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-primary/50">
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-medium text-foreground">{t.title}</p>
                          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                            <MessageCircle className="h-3.5 w-3.5" />{t.post_count} {t.post_count === 1 ? "post" : "posts"}
                            {t.last_post_at && <span>· last activity {new Date(t.last_post_at).toLocaleDateString("en-IN", { dateStyle: "medium" })}</span>}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
