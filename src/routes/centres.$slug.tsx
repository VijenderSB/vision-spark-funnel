import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Building2, CheckCircle2, MapPin, Phone, Clock, Sparkles } from "lucide-react";
import { centres, type Centre } from "@/lib/centres";

export const Route = createFileRoute("/centres/$slug")({
  head: ({ params }) => {
    const c = centres[params.slug];
    const title = c ? `${c.name} — Cataract & Eye Care` : "Eye Centre";
    const desc = c?.tagline ?? "Partnered eye hospital offering advanced cataract and eye care.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
      ],
    };
  },
  loader: ({ params }) => {
    const centre = centres[params.slug];
    if (!centre) throw notFound();
    return { centre };
  },
  component: CentrePage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="text-3xl font-bold">Centre not found</h1>
      <Link to="/" className="mt-6 inline-block text-primary underline">
        Back to home
      </Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="mt-2 text-muted-foreground">{error.message}</p>
    </div>
  ),
});

function CentrePage() {
  const { centre } = Route.useLoaderData() as { centre: Centre };

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="border-b border-border bg-gradient-to-b from-primary/5 to-background">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
          <div className="mt-6 flex items-start gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Building2 className="h-7 w-7" />
            </div>
            <div>
              <p className="text-sm font-medium uppercase tracking-wide text-primary">
                Partnered Eye Hospital
              </p>
              <h1 className="mt-2 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
                {centre.name}
              </h1>
              <p className="mt-3 text-lg text-muted-foreground">{centre.tagline}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <div>
              <h2 className="text-2xl font-semibold text-foreground">About the centre</h2>
              <p className="mt-3 text-muted-foreground">{centre.about}</p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-foreground">Services offered</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {centre.services.map((s) => (
                  <li
                    key={s}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-sm text-foreground">{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-foreground">Why choose us</h2>
              <ul className="mt-4 space-y-3">
                {centre.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-foreground">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact card */}
          <aside className="h-fit rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
            <h3 className="text-lg font-semibold text-foreground">Visit & contact</h3>
            <div className="mt-4 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-muted-foreground">{centre.address}</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <a href={`tel:${centre.phone.replace(/\s+/g, "")}`} className="text-foreground hover:text-primary">
                  {centre.phone}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-muted-foreground">{centre.hours}</span>
              </div>
            </div>
            <a
              href={`tel:${centre.phone.replace(/\s+/g, "")}`}
              className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Book Free Evaluation
            </a>
          </aside>
        </div>
      </section>
    </main>
  );
}
