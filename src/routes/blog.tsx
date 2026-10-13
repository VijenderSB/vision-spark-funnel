import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { pageMeta } from "@/lib/seo";
import bannerImage from "@/assets/banner-cataract-overview.jpg";

export const Route = createFileRoute("/blog")({
  head: () => pageMeta(
    "Cataract Surgery & IOL Lens Guides | CataractRx",
    "Patient-education guides on cataracts, lens (IOL) choices, surgery technologies, insurance and preparing for treatment.",
    "/blog",
  ),
  component: BlogIndexPage,
});

const guides = [
  {
    group: "Understanding cataracts",
    links: [
      { to: "/what-is-cataract", label: "What is a cataract?", note: "Causes, symptoms and treatment options explained" },
      { to: "/what-causes-cataracts-and-the-different-types-you-should-know", label: "Causes and types of cataract", note: "Nuclear, cortical, posterior subcapsular and congenital" },
      { to: "/vision-problems-with-cataracts", label: "Vision problems caused by cataracts", note: "Blur, glare, halos and faded colours" },
      { to: "/about-cataract/symptoms", label: "Signs & symptoms", note: "When to seek an eye examination" },
      { to: "/about-cataract/diagnosis", label: "Diagnosis & tests", note: "What happens at the pre-surgery evaluation" },
      { to: "/about-cataract/treatment", label: "Treatment & surgery", note: "How cataract surgery works, step by step" },
    ],
  },
  {
    group: "Lens (IOL) choices",
    links: [
      { to: "/lens-options", label: "Lens options explained", note: "Monofocal, toric, EDOF, multifocal and trifocal compared" },
      { to: "/lens-options", label: "IOL manufacturers & brands", note: "The companies and lens platforms, in the lens options guide" },
    ],
  },
  {
    group: "Surgery technology & planning",
    links: [
      { to: "/cataract-technologies", label: "Surgery technologies", note: "Standard, laser-assisted and robotic approaches" },
      { to: "/cashless-mediclaim", label: "Cashless insurance & mediclaim", note: "Insurers, schemes, documents and the approval process" },
      { to: "/faq", label: "Frequently asked questions", note: "Eligibility, cost, insurance and recovery" },
      { to: "/forum", label: "Patient forum", note: "Discuss lenses, prices and experiences with other patients" },
    ],
  },
] as const;

function BlogIndexPage() {
  return (
    <main className="min-h-screen bg-background">
      <PageBanner image={bannerImage} alt="Patient reading a cataract education guide">
        <div className="inline-flex items-center gap-2 border-l-2 border-accent-on-dark bg-primary/40 px-3 py-1 text-xs font-medium text-primary-foreground/80">
          <BookOpen className="h-3.5 w-3.5 text-accent-on-dark" />
          Patient education library
        </div>
        <h1 className="mt-4 max-w-3xl text-3xl font-semibold text-primary-foreground sm:text-5xl">
          Cataract surgery &amp; lens guides
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-primary-foreground/80 sm:text-lg">
          Plain-language guides on cataracts, lens choices, surgery technologies, insurance and preparing for treatment — written for patients, reviewed before publication.
        </p>
      </PageBanner>

      <section className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 lg:py-16">
        {guides.map((group) => (
          <section key={group.group}>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">{group.group}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.links.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group border border-border bg-card p-5 shadow-[var(--shadow-soft)] transition hover:border-primary/40"
                >
                  <p className="font-medium text-foreground group-hover:text-primary">{item.label}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.note}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Read guide <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </section>
    </main>
  );
}
