import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Eye, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageBanner } from "@/components/PageBanner";

type GuideSection = {
  title: string;
  description: string;
  points?: string[];
};

type CataractGuidePageProps = {
  eyebrow: string;
  title: string;
  introduction: string;
  sections: GuideSection[];
  noteTitle: string;
  note: string;
  bannerImage: string;
  bannerAlt: string;
};

const guideLinks = [
  { to: "/about-cataract", label: "Cataract overview" },
  { to: "/about-cataract/symptoms", label: "Signs & symptoms" },
  { to: "/about-cataract/causes-risk-factors", label: "Causes & risk factors" },
  { to: "/about-cataract/diagnosis", label: "Diagnosis & tests" },
  { to: "/about-cataract/treatment", label: "Treatment & surgery" },
] as const;

export function CataractGuidePage({
  eyebrow,
  title,
  introduction,
  sections,
  noteTitle,
  note,
  bannerImage,
  bannerAlt,
}: CataractGuidePageProps) {
  return (
    <main className="min-h-screen bg-background">
      <PageBanner image={bannerImage} alt={bannerAlt}>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary/40 px-3 py-1 text-xs font-medium text-primary-foreground/80">
            <Eye className="h-3.5 w-3.5 text-accent" />
            {eyebrow}
          </div>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-primary-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-primary-foreground/80 sm:text-lg">
            {introduction}
          </p>
      </PageBanner>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[240px_1fr] lg:py-16">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            About cataract
          </p>
          <nav className="mt-3 grid gap-1" aria-label="Cataract guide">
            {guideLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: true }}
                activeProps={{ className: "bg-secondary text-foreground" }}
                inactiveProps={{ className: "text-muted-foreground hover:bg-secondary/70 hover:text-foreground" }}
                className="rounded-lg px-3 py-2.5 text-sm font-medium transition"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        <div>
          <div className="space-y-10">
            {sections.map((section) => (
              <section key={section.title} className="border-b border-border/60 pb-10 last:border-0">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  {section.title}
                </h2>
                <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">
                  {section.description}
                </p>
                {section.points && (
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {section.points.map((point) => (
                      <li key={point} className="flex gap-3 rounded-xl border border-border bg-card p-4 text-sm leading-6 text-foreground shadow-[var(--shadow-soft)]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <section className="mt-4 rounded-2xl bg-secondary p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Stethoscope className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">{noteTitle}</h2>
                <p className="mt-2 leading-7 text-muted-foreground">{note}</p>
              </div>
            </div>
          </section>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/cataract-technologies">
                Explore surgery technologies <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/lens-options">Compare lens options</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}