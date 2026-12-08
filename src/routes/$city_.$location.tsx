import { BannerBackdrop } from "@/components/BannerBackdrop";
import { EYE_CENTRES_ENABLED } from "@/lib/site-features";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Building2, CheckCircle2, MapPin, Phone } from "lucide-react";
import bannerAsset from "@/assets/centre-banner.png";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { centres, type Centre } from "@/lib/centres";
import { getCityLocality, type MicroLocation } from "@/lib/micro-locations";
import { absoluteUrl } from "@/lib/seo";

// Locality pages live under their city: /delhi/connaught-place. The trailing underscore in the
// file name keeps this page separate from the /$city page instead of nesting inside it.
export const Route = createFileRoute("/$city_/$location")({
  head: ({ params }) => {
    const location = getCityLocality(params.city, params.location);
    const title = location
      ? `Cataract Surgery in ${location.name}, ${location.city} | CataractRx`
      : "Location not found";
    const description = location
      ? `Educational cataract, lens and insurance questions for ${location.name}, ${location.city}; confirm local services and charges directly.`
      : "Cataract care information near you.";
    const url = absoluteUrl(`/${params.city}/${params.location}`);
    const faqs = location ? getLocationFaqs(location.name) : [];
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { property: "og:image", content: bannerAsset },
        { name: "twitter:image", content: bannerAsset },
      ],
      links: location
        ? [{ rel: "canonical", href: url }]
        : [],
      scripts: location ? [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }),
      }, {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: location.city, item: absoluteUrl(`/${location.citySlug}`) },
            { "@type": "ListItem", position: 3, name: location.name, item: url },
          ],
        }),
      }] : [],
    };
  },
  loader: ({ params }) => {
    const location = getCityLocality(params.city, params.location);
    if (!location) throw notFound();
    return {
      location,
      nearbyCentres: location.nearbyCentreSlugs
        .map((slug) => centres[slug])
        .filter((centre): centre is Centre => Boolean(centre)),
    };
  },
  component: MicroLocationPage,
  notFoundComponent: () => (
    <main className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="text-3xl font-bold text-foreground">Location not found</h1>
      <Link to="/" className="mt-6 inline-block text-primary underline">Back to home</Link>
    </main>
  ),
  errorComponent: () => (
    <main className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="text-2xl font-bold text-foreground">This page could not load</h1>
      <p className="mt-2 text-muted-foreground">Please refresh the page or return home and try again.</p>
    </main>
  ),
});

function getLocationFaqs(locationName: string) {
  return [
    { question: `Who may need cataract assessment in ${locationName}?`, answer: "An ophthalmologist assesses symptoms, vision, eye measurements and overall health before recommending surgery. A website cannot establish eligibility." },
    { question: `How should I check cashless coverage near ${locationName}?`, answer: "Confirm policy conditions, waiting periods, lens limits and the hospital and surgeon’s current network status directly with the insurer or TPA. Obtain written pre-authorisation before admission." },
    { question: `How do I check CGHS, ECHS or DGEHS acceptance near ${locationName}?`, answer: "Check the scheme’s current official empanelment list and confirm referral, permission and package requirements directly with the scheme office and hospital. Directory inclusion is not proof of acceptance." },
    { question: `How can I arrange an appointment from ${locationName}?`, answer: "Use the centre’s verified official contact details to confirm availability, full address, timings and consultation charges. Bring prior eye reports and a medicines list. This page does not book an appointment." },
    { question: `What should I ask about IOL charges in ${locationName}?`, answer: "Ask for the exact model, lens charge and an itemised package including investigations, surgeon and facility fees, medicines and follow-up. Check exclusions and approved insurance amounts in writing; do not base a clinical decision on an incentive." },
  ];
}

function MicroLocationPage() {
  const loaderData = Route.useLoaderData() as { location: MicroLocation; nearbyCentres: Centre[] } | undefined;
  if (!loaderData) return null;
  const { location, nearbyCentres } = loaderData;
  const faqs = getLocationFaqs(location.name);
  return (
    <main className="min-h-screen bg-background">
      <section className="relative isolate min-h-[430px] overflow-hidden border-b border-border bg-primary text-primary-foreground">
        <BannerBackdrop image={bannerAsset} alt="Cataract care topic illustration" width={1344} height={512} />
        <div className="relative mx-auto flex min-h-[430px] max-w-6xl items-end px-4 py-14 sm:px-6 sm:py-16">
          <div>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-primary-foreground/75">
              <Link to="/" className="hover:text-primary-foreground">Home</Link>
              <span aria-hidden="true">›</span>
              <Link to="/$city" params={{ city: location.citySlug }} className="inline-flex items-center gap-1 hover:text-primary-foreground">
                <ArrowLeft className="h-4 w-4" /> {location.city}
              </Link>
              <span aria-hidden="true">›</span>
              <span aria-current="page" className="text-primary-foreground">{location.name}</span>
            </nav>
            <p className="mt-6 text-sm font-medium uppercase text-accent-on-dark">{location.zone} · {location.city}</p>
            <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-5xl">Cataract Surgery in {location.name}, {location.city}</h1>
            <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80">
              Read about cataract assessment, surgical methods and lens options near {location.name}, {location.city}.
            </p>
            <Button asChild className="mt-7 gap-2">
              <Link to="/about-cataract/diagnosis">Read about cataract assessment</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold text-foreground">Cataract care near {location.name}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              This guide helps readers in {location.name} prepare questions about cataract assessment, lens choices, risks and payment. Confirm services, location and current empanelment directly with each centre. A listing does not establish local availability or clinical suitability.
            </p>
            <h2 className="mt-10 text-2xl font-semibold text-foreground">Topics to discuss</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {["Comprehensive cataract evaluation", "Premium IOL counselling", "Robotic and bladeless surgery options", "Cashless insurance assistance", "CGHS, ECHS and panel support", "Post-surgery follow-up guidance"].map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" /><span className="text-sm text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside>
            {EYE_CENTRES_ENABLED && <h2 className="text-xl font-semibold text-foreground">Nearby listed centres</h2>}
            <div className="mt-4 space-y-4">
              {(EYE_CENTRES_ENABLED ? nearbyCentres : []).map((centre: Centre) => (
                <Link key={centre.slug} to="/centres/$slug" params={{ slug: centre.slug }} className="group block border border-border bg-card p-5 transition hover:border-primary/50 hover:shadow-[var(--shadow-soft)]">
                  <div className="flex items-center gap-3"><Building2 className="h-5 w-5 text-primary" /><h3 className="font-semibold text-foreground">{centre.name}</h3></div>
                  <p className="mt-2 text-sm text-muted-foreground">{centre.tagline}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">View centre <ArrowRight className="h-4 w-4" /></span>
                </Link>
              ))}
            </div>
            <div className="mt-5 flex items-start gap-3 rounded-xl bg-secondary p-4 text-sm text-muted-foreground"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />Guide for {location.name}, {location.zone}; provider coverage is not confirmed.</div>
          </aside>
        </div>
      </section>

      <section className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">Patient questions</p>
          <h2 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">
            Cataract surgery FAQs for {location.name}
          </h2>
          <p className="mt-3 text-muted-foreground">
            Practical guidance on eligibility, cashless claims, government panels and appointments near {location.name}.
          </p>
          <Accordion type="single" collapsible className="mt-7 border-t border-border">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger className="text-left text-base text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pr-8 leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </main>
  );
}