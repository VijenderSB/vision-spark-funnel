import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Car, Quote, Smartphone } from "lucide-react";
import familyAsset from "@/assets/happy-patients-family.png.asset.json";
import { Button } from "@/components/ui/button";
import { PageBanner } from "@/components/PageBanner";
import { absoluteUrl } from "@/lib/seo";

const stories = [
  {
    name: "Ramesh A.",
    detail: "67 years",
    icon: Smartphone,
    quote:
      "I struggled with blurry vision and reading small print. After cataract surgery with an EDOF lens, I found it easier to read, drive and use my phone with less dependence on glasses.",
  },
  {
    name: "Meera G.",
    detail: "72 years",
    icon: Car,
    quote:
      "Before surgery, night driving was difficult because of glare and halos. After treatment, I felt more confident and independent in my daily routine.",
  },
  {
    name: "Rajesh P.",
    detail: "65 years",
    icon: BookOpen,
    quote:
      "Reading books mattered greatly to me. My treatment and lens choice helped me return to reading, watching television and cooking with less reliance on glasses.",
  },
] as const;

const title = "Patient Testimonials & Reviews | CataractRx";
const description =
  "Read cataract surgery patient experiences about lens selection, recovery, daily activities and life after treatment.";
const canonical = absoluteUrl("/testimonials");

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: canonical }],
  }),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-background">
      <PageBanner image={familyAsset.url} alt="Family supporting an older relative during cataract care">
        <p className="text-xs font-semibold uppercase text-accent">Patient experiences</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold text-primary-foreground sm:text-5xl">
          Cataract surgery patient stories
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-primary-foreground/85 sm:text-lg">
          Personal accounts of choosing a lens, returning to everyday activities and adjusting after cataract surgery.
        </p>
      </PageBanner>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase text-primary">Shared experiences</p>
          <h2 className="mt-2 text-3xl font-semibold text-foreground">What patients told CataractRx</h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            These stories describe individual experiences. Names are shortened for privacy, and outcomes vary with eye health, lens suitability, surgery and healing.
          </p>
        </div>

        <div className="mt-9 grid gap-5 lg:grid-cols-3">
          {stories.map(({ name, detail, icon: Icon, quote }) => (
            <article key={name} className="flex h-full flex-col border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center bg-secondary text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <Quote className="h-7 w-7 text-border" aria-hidden="true" />
              </div>
              <blockquote className="mt-6 flex-1 text-base leading-7 text-foreground">“{quote}”</blockquote>
              <footer className="mt-6 border-t border-border pt-4">
                <p className="font-semibold text-foreground">{name}</p>
                <p className="text-sm text-muted-foreground">{detail}</p>
              </footer>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-2xl font-semibold text-secondary-foreground">Make a decision based on your own eyes and lifestyle</h2>
            <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">
              A patient story can help you prepare questions, but your surgeon should recommend a lens only after examining your eyes and discussing your visual priorities.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild><Link to="/lens-options">Compare lens options <ArrowRight /></Link></Button>
            <Button asChild variant="outline"><Link to="/forum">Ask the patient forum</Link></Button>
          </div>
        </div>
      </section>
    </main>
  );
}