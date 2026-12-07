import { PageBanner } from "@/components/PageBanner";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { ForumNavigation } from "@/components/ForumNavigation";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { forumFaqs, forumEducationReviewedAt } from "@/lib/forum-education";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/forum/faqs")({
  head: () => pageMeta("Cataract Patient FAQs: Lenses, Insurance & Recovery | CataractRx", "Educational answers on cataract surgery timing, IOL choices, cost questions, insurance checks and urgent recovery symptoms, with clinical sources.", "/forum/faqs"),
  component: ForumFaqPage,
});

function ForumFaqPage() {
  const categories = [...new Set(forumFaqs.map((faq) => faq.category))];
  return (
    <main>
      <PageBanner maxWidth="max-w-5xl">
        <p className="text-xs font-bold uppercase text-accent-on-dark">Patient questions</p>
        <h1 className="mt-3 text-3xl font-bold text-primary-foreground sm:text-4xl">Cataract FAQs</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-primary-foreground/85">Questions about surgery, lenses, bills and recovery. These answers support a discussion with your treating team; they cannot determine diagnosis, eligibility, insurance approval or treatment suitability.</p>
        <p className="mt-3 text-xs text-primary-foreground/85">Sources checked {forumEducationReviewedAt}. Clinical references from outside India are not evidence of Indian charges or insurance terms.</p>
      </PageBanner>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <ForumNavigation />

      <aside className="border-l-4 border-destructive bg-muted p-5">
        <p className="text-sm font-semibold text-foreground">Sudden vision loss or severe eye pain?</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Seek urgent eye care. Do not wait for a forum answer or callback, especially after surgery.</p>
      </aside>
      {categories.map((category) => (
        <section key={category} className="mt-8">
          <h2 className="text-xl font-semibold text-foreground">{category}</h2>
          <Accordion type="multiple" className="mt-3">
            {forumFaqs.filter((faq) => faq.category === category).map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger className="gap-4 text-base text-foreground">{faq.question}</AccordionTrigger>
                <AccordionContent className="space-y-3 text-sm leading-7 text-muted-foreground">
                  <p>{faq.answer}</p>
                  {"note" in faq && <p className="text-xs">{faq.note}</p>}
                  {faq.sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 text-xs font-semibold text-primary underline underline-offset-4">{source.name}<ArrowUpRight className="mt-1 h-3 w-3 shrink-0" /></a>)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      ))}
      <section className="mt-8 border-t border-border py-6">
        <h2 className="text-lg font-semibold text-foreground">Have another educational question?</h2>
        <p className="mt-2 text-sm text-muted-foreground">Visitor questions remain private until email verification and editorial approval. Please omit identifying records and contact details from the message.</p>
        <Button asChild variant="outline" className="mt-4"><Link to="/forum">Visit discussions</Link></Button>
      </section>
      </div>
    </main>
  );
}