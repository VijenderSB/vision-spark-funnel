import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import bannerAsset from "@/assets/centre-banner.png.asset.json";

import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  MapPin,
  Phone,
  Clock,
  Sparkles,
  Star,
  UserRound,
  Quote,
} from "lucide-react";
import { centres, type Centre } from "@/lib/centres";
import { absoluteUrl } from "@/lib/seo";

export const Route = createFileRoute("/centres/$slug")({
  head: ({ params }) => {
    const c = centres[params.slug];
    const title = c ? `${c.name} — Cataract & Eye Care` : "Eye Centre";
    const desc = c?.tagline ?? "Eye-centre directory information.";
    const url = absoluteUrl(`/centres/${params.slug}`);
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
      ],
      links: c ? [{ rel: "canonical", href: url }] : [],
      scripts: c ? [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalClinic",
          name: c.name,
          description: c.about,
          url,
          medicalSpecialty: "Ophthalmology",
          
          address: c.locations.map((location) => ({
            "@type": "PostalAddress",
            addressLocality: location.label,
            addressCountry: "IN",
          })),
        }),
      }] : [],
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
  errorComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="mt-2 text-muted-foreground">Please refresh the page or return home and try again.</p>
    </div>
  ),
});

function CentrePage() {
  const { centre } = Route.useLoaderData() as { centre: Centre };

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative isolate min-h-[430px] overflow-hidden border-b border-border bg-primary text-primary-foreground">
        <img src={bannerAsset.url} alt={`${centre.name} banner`} className="absolute inset-0 h-full w-full object-cover" width={1344} height={512} />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/25" />
        <div className="relative mx-auto flex min-h-[430px] max-w-6xl flex-col justify-end px-4 py-14 sm:px-6 sm:py-16">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-primary-foreground/75 hover:text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
          <div className="mt-6 max-w-3xl">
            <div>
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-primary-foreground/10 text-accent">
                  <Building2 className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-sm font-medium uppercase text-accent">
                    Eye-centre directory
                  </p>
                  <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-5xl">
                    {centre.name}
                  </h1>
                  <p className="mt-3 text-lg text-primary-foreground/80">{centre.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {centre.locations.map((l) => (
                      <span
                        key={l.label}
                        className="inline-flex items-center gap-1.5 border border-primary-foreground/20 bg-primary/30 px-3 py-1 text-xs font-medium"
                      >
                        <MapPin className="h-3.5 w-3.5 text-primary" /> {l.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <div>
              <h2 className="text-2xl font-semibold text-foreground">About the centre</h2>
              <p className="mt-3 text-muted-foreground">{centre.about}</p>
              <p className="mt-4 text-muted-foreground">{centre.description}</p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-foreground">Services to confirm</h2>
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
              <h2 className="text-2xl font-semibold text-foreground">Checks before choosing care</h2>
              <ul className="mt-4 space-y-3">
                {centre.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-foreground">{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Doctor profile */}
            <div>
              <h2 className="text-2xl font-semibold text-foreground">Clinician details to confirm</h2>
              <div className="mt-4 rounded-2xl border border-border bg-card p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  {centre.doctor.image ? (
                    <img
                      src={centre.doctor.image}
                      alt={centre.doctor.name}
                      className="h-32 w-32 shrink-0 rounded-2xl object-cover"
                    />
                  ) : (
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <UserRound className="h-10 w-10" />
                    </div>
                  )}
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{centre.doctor.name}</h3>
                    <p className="text-sm font-medium text-primary">{centre.doctor.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Registration and current credentials require direct confirmation
                    </p>
                    <p className="mt-3 text-muted-foreground">{centre.doctor.bio}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Locations */}
            <div>
              <h2 className="text-2xl font-semibold text-foreground">Our locations</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {centre.locations.map((l) => (
                  <div key={l.label} className="rounded-2xl border border-border bg-card p-5">
                    <p className="text-sm font-semibold text-primary">{l.label}</p>
                    <div className="mt-3 space-y-2 text-sm">
                      <div className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span className="text-muted-foreground">{l.address}</span>
                      </div>
                      {l.phone && <div className="flex items-start gap-2">
                        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <a
                          href={`tel:${l.phone.replace(/\s+/g, "")}`}
                          className="text-foreground hover:text-primary"
                        >
                          {l.phone}
                        </a>
                      </div>}
                      <div className="flex items-start gap-2">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span className="text-muted-foreground">{l.hours}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Appointment lead form */}
          <aside className="h-fit lg:sticky lg:top-6">
            <div className="border-l-4 border-primary bg-secondary p-6"><h2 className="text-xl font-semibold text-foreground">Before arranging care</h2><p className="mt-3 leading-7 text-muted-foreground">Contact the centre through its verified official contact details. Confirm its full address, timings, treating clinician, services, charges and current empanelment. Online booking is not offered on this directory page.</p></div>
          </aside>
        </div>
      </section>
    </main>
  );
}

