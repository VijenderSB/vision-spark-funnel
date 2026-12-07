import { BannerBackdrop } from "@/components/BannerBackdrop";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { MessageSquareText, MessageCircle, ArrowRight } from "lucide-react";
import { listRecentThreads } from "@/lib/forum.functions";
import { scopeLabels, type ScopeType } from "@/lib/forum-scope";
import { ForumPostForm } from "@/components/ForumPostForm";
import { pageMeta } from "@/lib/seo";
import { ForumNavigation } from "@/components/ForumNavigation";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/forum/")({
  head: () => pageMeta("Cataract Educational Discussion Forum | CataractRx", "Moderated educational questions about cataract, intraocular lenses, insurance and charges. No provider or product endorsements.", "/forum"),
  component: ForumIndex,
});

function ForumIndex() {
  const { data: threads = [], isLoading, isError } = useQuery({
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
    <main>
      <section className="relative isolate overflow-hidden bg-primary py-14 text-primary-foreground sm:py-20">
      <BannerBackdrop />
      <div className="relative mx-auto flex max-w-5xl items-center gap-4 px-4 sm:px-6">
        <div className="flex h-12 w-12 items-center justify-center bg-primary-foreground/10 text-accent-on-dark"><MessageSquareText className="h-6 w-6" /></div>
        <div>
          <p className="text-xs font-bold uppercase text-accent-on-dark">Patient community</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-5xl">Patient Forum</h1>
          <p className="mt-2 text-sm text-primary-foreground/80">Educational questions about cataract, IOLs and charges. Published posts show a display name; email and mobile are private. Verification and editorial review are required.</p>
        </div>
      </div>
      </section>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <ForumNavigation />
      <section className="grid gap-6 py-8 sm:grid-cols-2">
        <div className="border-l-4 border-primary pl-5">
          <h2 className="text-xl font-semibold text-foreground">Published patient experiences</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Real accounts from independent sources: uncertainty before surgery, vision changes and recovery questions. Individual experiences are not predictions of your outcome.</p>
          <Button asChild variant="link" className="mt-2 px-0"><Link to="/forum/patient-stories">Read patient experiences <ArrowRight className="h-4 w-4" /></Link></Button>
        </div>
        <div className="border-l-4 border-accent pl-5">
          <h2 className="text-xl font-semibold text-foreground">Questions patients ask</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Surgery timing, lens choices, insurance paperwork and recovery — with source-linked answers and questions for your ophthalmologist.</p>
          <Button asChild variant="link" className="mt-2 px-0"><Link to="/forum/faqs">Read cataract FAQs <ArrowRight className="h-4 w-4" /></Link></Button>
        </div>
      </section>

      <section className="border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
        <h2 className="text-lg font-semibold text-foreground">Start a general discussion</h2>
        <p className="mt-1 text-sm text-muted-foreground">No testimonials, rankings, product endorsements, promotional outcomes or identifiable medical records. Forum content is not clinical advice.</p>
        <div className="mt-4">
          <ForumPostForm scope={{ scopeType: "general", scopeSlug: "all", title: "General cataract & IOL discussion", contextLabel: "General" }} />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-foreground">Recent discussions</h2>
        {isLoading ? (
          <p className="mt-4 text-sm text-muted-foreground">Loading…</p>
        ) : isError ? (
          <p role="status" className="mt-4 border border-border p-6 text-sm text-muted-foreground">Visitor discussions could not be loaded. Patient experiences and FAQs remain available above.</p>
        ) : threads.length === 0 ? (
          <p className="mt-4 rounded-lg border border-dashed border-border p-6 text-sm text-muted-foreground">No approved visitor discussions are available yet. Explore the published experiences and FAQs above, or submit an educational question for review.</p>
        ) : (
          <div className="mt-4 grid gap-6">
            {Array.from(grouped.entries()).map(([type, list]) => (
              <div key={type} className="min-w-0">
                <h3 className="mb-2 break-words text-xs font-semibold uppercase text-primary">{scopeLabels[type]}</h3>
                <ul className="grid min-w-0 gap-2">
                  {list.map((t) => (
                    <li key={t.id} className="min-w-0">
                      <Link to="/forum/$scopeType/$scopeSlug" params={{ scopeType: t.scope_type, scopeSlug: t.scope_slug }} className="flex max-w-full items-center justify-between gap-3 overflow-hidden border border-border bg-card p-4 transition hover:border-primary/50 hover:shadow-[var(--shadow-soft)]">
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-medium text-foreground">{t.title}</p>
                          <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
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
      </div>
    </main>
  );
}
