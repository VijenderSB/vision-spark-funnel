import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Building2, CheckCircle2, MapPin, Phone } from "lucide-react";
import bannerAsset from "@/assets/centre-banner.png.asset.json";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { centres, type Centre } from "@/lib/centres";
import { microLocations } from "@/lib/micro-locations";
import { absoluteUrl } from "@/lib/seo";

export const Route = createFileRoute("/locations/$location")({
  head: ({ params }) => {
    const location = microLocations[params.location];
    const title = location
      ? `Cataract Surgery in ${location.name} | Eye Centres`
      : "Location not found";
    const description = location
      ? `Find cataract evaluation, premium IOL options and cashless surgery support near ${location.name}, ${location.city}.`
      : "Find trusted cataract care near you.";
    const url = absoluteUrl(`/locations/${params.location}`);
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
      }] : [],
    };
  },
  loader: ({ params }) => {
    const location = microLocations[params.location];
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
    { question: `Who is eligible for cataract surgery in ${locationName}?`, answer: `Patients in ${locationName} with cataract-related blurred vision, glare, faded colours or difficulty with daily activities can request an evaluation. A surgeon confirms eligibility after an eye examination, measurements and a review of general health and medicines.` },
    { question: `Is cashless cataract surgery available near ${locationName}?`, answer: `Cashless treatment may be available at a partnered centre, depending on your insurer, policy terms, room eligibility, waiting period and pre-authorisation approval. Our coordinator can check the current network status and help with documents before admission.` },
    { question: `Are CGHS, ECHS and DGEHS beneficiaries accepted near ${locationName}?`, answer: `Selected partnered centres support CGHS, ECHS, DGEHS and other government or institutional panels. Empanelment and referral requirements can vary, so please share your beneficiary card and referral or permission documents for confirmation before booking surgery.` },
    { question: `How do I book a cataract appointment from ${locationName}?`, answer: `Call the care team or use the FREE evaluation option on this page. We will confirm your preferred date, payment category and the most convenient partnered centre serving ${locationName}. Bring previous eye reports, a medicines list, photo ID and insurance or panel documents if applicable.` },
    { question: `Is a premium lens upgrade free for every patient in ${locationName}?`, answer: `No. Any complimentary or subsidised premium IOL upgrade is subject to clinical suitability, the selected lens, package terms and insurance or panel rules. The surgeon and counsellor will explain the available options and any additional cost after evaluation.` },
  ];
}

function MicroLocationPage() {
  const loaderData = Route.useLoaderData() as { location: (typeof microLocations)[string]; nearbyCentres: Centre[] } | undefined;
  if (!loaderData) return null;
  const { location, nearbyCentres } = loaderData;
  const faqs = getLocationFaqs(location.name);
  return (
    <main className="min-h-screen bg-background">
      <section className="relative isolate min-h-[430px] overflow-hidden border-b border-border bg-primary text-primary-foreground">
        <img src={bannerAsset.url} alt={`Cataract care near ${location.name}`} className="absolute inset-0 h-full w-full object-cover" width={1344} height={512} />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/25" />
        <div className="relative mx-auto flex min-h-[430px] max-w-6xl items-end px-4 py-14 sm:px-6 sm:py-16">
          <div>
            <Link to="/$city" params={{ city: "delhi" }} className="inline-flex items-center gap-2 text-sm text-primary-foreground/75 hover:text-primary-foreground">
              <ArrowLeft className="h-4 w-4" /> Delhi cataract care
            </Link>
            <p className="mt-6 text-sm font-medium uppercase text-accent">{location.zone} · Local eye care</p>
            <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-5xl">Cataract Surgery in {location.name}</h1>
            <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80">
              Access trusted cataract surgeons, advanced diagnostics and premium lens options near {location.name}, {location.city}.
            </p>
            <Button asChild className="mt-7 gap-2">
              <a href="tel:+919999999999"><Phone className="h-4 w-4" /> Book FREE evaluation</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold text-foreground">Cataract care near {location.name}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Our care coordinators help patients in {location.name} compare suitable cataract surgery technologies, understand monofocal and premium IOL choices, and identify the most convenient partnered centre. Final treatment and lens recommendations follow a complete surgeon-led eye examination.
            </p>
            <h2 className="mt-10 text-2xl font-semibold text-foreground">Services available</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {["Comprehensive cataract evaluation", "Premium IOL counselling", "Robotic and bladeless surgery options", "Cashless insurance assistance", "CGHS, ECHS and panel support", "Post-surgery follow-up guidance"].map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" /><span className="text-sm text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside>
            <h2 className="text-xl font-semibold text-foreground">Nearby partnered centres</h2>
            <div className="mt-4 space-y-4">
              {nearbyCentres.map((centre: Centre) => (
                <Link key={centre.slug} to="/centres/$slug" params={{ slug: centre.slug }} className="group block border border-border bg-card p-5 transition hover:border-primary/50 hover:shadow-[var(--shadow-soft)]">
                  <div className="flex items-center gap-3"><Building2 className="h-5 w-5 text-primary" /><h3 className="font-semibold text-foreground">{centre.name}</h3></div>
                  <p className="mt-2 text-sm text-muted-foreground">{centre.tagline}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">View centre <ArrowRight className="h-4 w-4" /></span>
                </Link>
              ))}
            </div>
            <div className="mt-5 flex items-start gap-3 rounded-xl bg-secondary p-4 text-sm text-muted-foreground"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />Serving {location.name} and nearby areas across {location.zone}.</div>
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