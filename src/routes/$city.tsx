import { BannerBackdrop } from "@/components/BannerBackdrop";
import { getCityLocalities, localityPath } from "@/lib/micro-locations";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  MapPin,
  Phone,
  Sparkles,
  ArrowRight,
  CircleHelp,
  IndianRupee,
} from "lucide-react";
import bannerAsset from "@/assets/centre-banner.png";
import { Button } from "@/components/ui/button";
import { LeadEnquiryForm } from "@/components/LeadEnquiryForm";
import { cities, getCityCentres, type City } from "@/lib/cities";
import type { Centre } from "@/lib/centres";
import { absoluteUrl } from "@/lib/seo";

export const Route = createFileRoute("/$city")({
  head: ({ params }) => {
    const c = cities[params.city];
    const title = c
      ? c.seoTitle ?? `Cataract Surgery Information in ${c.name} | CataractRx`
      : "City not found";
    const desc =
      c?.intro ??
      "Cataract surgery and lens information in India.";
    const url = absoluteUrl(`/${params.city}`);
    return {
      meta: [
        { title },
        { name: "description", content: desc.slice(0, 160) },
        { property: "og:title", content: title },
        { property: "og:description", content: desc.slice(0, 160) },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc.slice(0, 160) },
        { property: "og:image", content: bannerAsset },
        { name: "twitter:image", content: bannerAsset },
      ],
      links: c ? [{ rel: "canonical", href: url }] : [],
      scripts: c ? [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: title,
          description: desc.slice(0, 160),
          url,
          about: { "@type": "MedicalProcedure", name: "Cataract surgery" },
          areaServed: { "@type": "City", name: c.name },
        }),
      }] : [],
    };
  },
  loader: ({ params }) => {
    const city = cities[params.city];
    if (!city) throw notFound();
    return { city, centres: getCityCentres(city) };
  },
  component: CityPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="text-3xl font-bold">City not found</h1>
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

function CityPage() {
  const { city, centres } = Route.useLoaderData() as {
    city: City;
    centres: Centre[];
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative isolate min-h-[430px] overflow-hidden border-b border-border bg-primary text-primary-foreground">
        <BannerBackdrop image={bannerAsset} alt="Cataract care topic illustration" width={1344} height={512} />
        <div className="relative mx-auto flex min-h-[430px] max-w-6xl flex-col justify-end px-4 py-14 sm:px-6 sm:py-16">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-primary-foreground/75 hover:text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
          <div className="mt-6 max-w-3xl">
            <div>
              <p className="text-sm font-medium uppercase text-accent-on-dark">
                Cataract Care · {city.state}
              </p>
              <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-5xl">
                Cataract Surgery in {city.name}
              </h1>
              <p className="mt-3 text-lg text-primary-foreground/90">{city.tagline}</p>
              <p className="mt-4 max-w-2xl text-primary-foreground/75">{city.intro}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Localities in this city (Delhi today) */}
      <CityLocalities citySlug={city.slug} cityName={city.name} />

      {/* Body */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <div>
              <h2 className="text-2xl font-semibold text-foreground">
                {(city.established || centres.length === 0) ? `Planning cataract surgery in ${city.name}` : `Eye-centre directory for ${city.name}`}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {(city.established || centres.length === 0)
                  ? `Use this guide to compare treatment choices, lens categories, likely cost factors and payment routes in ${city.name}.`
                  : "Directory entries are not endorsements. Confirm current services and charges directly."}
              </p>

              {centres.length === 0 ? (
                true ? <NationalCityGuide city={city} /> : (
                  <div className="mt-6 rounded-2xl border border-dashed border-border bg-card p-8 text-center">
                    <Building2 className="mx-auto h-10 w-10 text-primary" />
                    <h3 className="mt-4 text-lg font-semibold text-foreground">Provider details not confirmed in {city.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">Use the patient guides to prepare questions, and verify local providers directly before arranging care.</p>
                  </div>
                )
              ) : (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {centres.map((c) => (
                    <Link
                      key={c.slug}
                      to="/centres/$slug"
                      params={{ slug: c.slug }}
                      className="group flex flex-col border border-border bg-card p-5 transition hover:border-primary/50 hover:shadow-[var(--shadow-soft)]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <Building2 className="h-5 w-5" />
                        </div>
                        <h3 className="text-base font-semibold text-foreground group-hover:text-primary">
                          {c.name}
                        </h3>
                      </div>
                      <p className="mt-3 text-sm text-muted-foreground">{c.tagline}</p>
                      <div className="mt-4 space-y-1.5">
                        {c.locations
                          .filter((l) =>
                            l.address.toLowerCase().includes(city.name.toLowerCase()),
                          )
                          .map((l) => (
                            <div
                              key={l.label}
                              className="flex items-start gap-2 text-xs text-muted-foreground"
                            >
                              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                              <span>{l.address}</span>
                            </div>
                          ))}
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary">
                        View centre <ArrowRight className="h-4 w-4" />
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-foreground">
                {city.established ? `Questions to ask before surgery in ${city.name}` : "Questions to discuss before treatment"}
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {(city.established ? [
                  "Which tests are included before surgery?",
                  "Which exact IOL model is being recommended and why?",
                  "What is included in the written package estimate?",
                  "Is cashless approval confirmed in writing?",
                  "Who handles urgent concerns after discharge?",
                  "When are the first follow-up visits scheduled?",
                ] : [
                  "Which tests are needed before surgery?",
                  "Which IOL model is appropriate, and why?",
                  "Is laser assistance clinically indicated?",
                  "Is insurance or scheme approval confirmed?",
                  "Is current panel empanelment documented?",
                  "What recovery and follow-up plan is advised?",
                ]).map((s) => (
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
              <h2 className="text-2xl font-semibold text-foreground">
                {city.established ? `How to compare providers in ${city.name}` : `How to compare providers in ${city.name}`}
              </h2>
              <ul className="mt-4 space-y-3">
                {(city.established ? [
                  "Confirm the operating surgeon and their cataract experience",
                  "Compare the same IOL model across itemised estimates",
                  "Check hospital accreditation and infection-control practices",
                  "Review realistic spectacle needs and possible visual side effects",
                ] : [
                  "Check the treating clinician’s registration",
                  "Confirm the exact IOL model and supply",
                  "Request written, itemised charges and exclusions",
                  "Discuss realistic benefits, risks and spectacle needs",
                ]).map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-foreground">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Lead form */}
          <aside className="h-fit lg:sticky lg:top-6">
            <LeadEnquiryForm
              title={`Enquire about cataract care in ${city.name}`}
              description="Share your details and we will call you back with information about cataract care options in your city. Confirm provider registration, services and written charges directly before arranging treatment."
              defaultCity={city.name}
            />
            <Button asChild variant="outline" className="mt-4 w-full"><Link to="/cashless-mediclaim">Insurance checklist</Link></Button>
          </aside>
        </div>
      </section>
    </main>
  );
}

function NationalCityGuide({ city }: { city: City }) {
  const guides = [
    {
      icon: IndianRupee,
      title: `Cataract surgery cost in ${city.name}`,
      text: "The final package can vary by hospital, surgeon, diagnostics, surgery method, IOL model, medicines and follow-up care. Ask for a written, itemised estimate before admission.",
    },
    {
      icon: Sparkles,
      title: "Compare lens options",
      text: "Monofocal lenses usually prioritise one distance. Toric lenses correct eligible astigmatism, while multifocal, trifocal and EDOF designs may reduce dependence on glasses for selected patients.",
    },
    {
      icon: Building2,
      title: `Choosing a surgeon and hospital in ${city.name}`,
      text: "Compare the surgeon’s cataract experience, biometry and corneal testing, infection-control standards, lens traceability, emergency support and the follow-up plan—not advertising claims alone.",
    },
    {
      icon: CircleHelp,
      title: "Insurance and cashless checks",
      text: `Confirm whether the ${city.name} hospital and surgeon are currently in network, then check waiting periods, sub-limits, room eligibility, consumables and pre-authorisation requirements with the insurer or TPA.`,
    },
  ];

  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {guides.map(({ icon: Icon, title, text }) => (
        <article key={title} className="border border-border bg-card p-5">
          <Icon className="h-6 w-6 text-primary" />
          <h3 className="mt-4 font-semibold text-foreground">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
        </article>
      ))}
    </div>
  );
}


function CityLocalities({ citySlug, cityName }: { citySlug: string; cityName: string }) {
  const groups = getCityLocalities(citySlug);
  if (groups.length === 0) return null;
  const total = groups.reduce((count, group) => count + group.locations.length, 0);
  return (
    <section className="border-b border-border bg-muted/30" aria-labelledby="city-localities">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="text-sm font-medium uppercase tracking-wide text-primary">Local areas</p>
        <h2 id="city-localities" className="mt-2 text-2xl font-semibold text-foreground">Cataract care guides for {total} areas of {cityName}</h2>
        <p className="mt-2 max-w-3xl text-muted-foreground">Choose your area for local questions on cataract assessment, lens choices, insurance and government-scheme checks.</p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <div key={group.zone}>
              <h3 className="border-b border-border pb-2 text-sm font-bold uppercase tracking-wide text-foreground">{group.zone}</h3>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
                {group.locations.map((location) => (
                  <li key={location.slug}>
                    <Link to={localityPath(location)} className="text-sm text-muted-foreground hover:text-primary hover:underline">{location.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
