import { PageBanner } from "@/components/PageBanner";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { ForumNavigation } from "@/components/ForumNavigation";
import { Button } from "@/components/ui/button";
import { patientExperiences, forumEducationReviewedAt } from "@/lib/forum-education";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/forum/patient-stories")({
  head: () => pageMeta("Published Cataract Patient Experiences | CataractRx Forum", "Source-linked cataract experiences about waiting, childhood care and lens decisions. Educational summaries, not testimonials or predicted outcomes.", "/forum/patient-stories"),
  component: PatientStoriesPage,
});

function PatientStoriesPage() {
  return (
    <main>
      <PageBanner maxWidth="max-w-5xl">
        <p className="flex items-center gap-2 text-xs font-bold uppercase text-accent-on-dark"><BookOpen className="h-4 w-4" />Published accounts</p>
        <h1 className="mt-3 text-3xl font-bold text-primary-foreground sm:text-4xl">Cataract patient experiences</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-primary-foreground/85">Real, publicly published accounts summarised for education. These people have not posted to CataractRx. The summaries are not testimonials, endorsements or evidence of a typical result; one community account is self-reported and unverified.</p>
        <p className="mt-3 text-xs text-primary-foreground/85">Sources checked {forumEducationReviewedAt}. Original wording and images remain with their publishers.</p>
      </PageBanner>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <ForumNavigation />

      <div className="grid gap-6">
        {patientExperiences.map((story) => (
          <article key={story.id} className="rounded-lg border border-border bg-card p-5 sm:p-7">
            <p className="text-xs font-semibold uppercase text-primary">{story.category}</p>
            <h2 className="mt-2 text-xl font-semibold text-foreground">{story.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{story.person} · {story.sourceName}</p>
            <p className="mt-4 text-sm leading-7 text-foreground">{story.summary}</p>
            <p className="mt-3 border-l-2 border-accent pl-3 text-sm leading-6 text-muted-foreground">{story.context}</p>
            <h3 className="mt-5 text-sm font-semibold text-foreground">Questions to bring to your clinic</h3>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">{story.questions.map((q) => <li key={q}>{q}</li>)}</ul>
            <a href={story.source} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4">Read original account at {story.sourceName}<ArrowUpRight className="h-4 w-4 shrink-0" /></a>
          </article>
        ))}
      </div>
      <section className="mt-8 border-t border-border py-6">
        <h2 className="text-lg font-semibold text-foreground">Your situation needs its own assessment</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Age, other eye conditions and visual needs can change the treatment discussion. Use these accounts to prepare questions, not to select a procedure or lens.</p>
        <Button asChild variant="outline" className="mt-4"><Link to="/forum/faqs">Explore cataract FAQs</Link></Button>
      </section>
      </div>
    </main>
  );
}