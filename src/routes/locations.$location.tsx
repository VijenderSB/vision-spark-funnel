import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Building2, CheckCircle2, MapPin, Phone } from "lucide-react";
import bannerImg from "@/assets/centre-banner.jpg";
import { Button } from "@/components/ui/button";
import { centres, type Centre } from "@/lib/centres";
import { microLocations } from "@/lib/micro-locations";

export const Route = createFileRoute("/locations/$location")({
  head: ({ params }) => {
    const location = microLocations[params.location];
    const title = location
      ? `Cataract Surgery in ${location.name} | Eye Centres`
      : "Location not found";
    const description = location
      ? `Find cataract evaluation, premium IOL options and cashless surgery support near ${location.name}, ${location.city}.`
      : "Find trusted cataract care near you.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
      links: location
        ? [{ rel: "canonical", href: `https://www.cataractupgrade.com/locations/${location.slug}` }]
        : [],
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
  errorComponent: ({ error }) => (
    <main className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="text-2xl font-bold text-foreground">This page could not load</h1>
      <p className="mt-2 text-muted-foreground">{error.message}</p>
    </main>
  ),
});

function MicroLocationPage() {
  const { location, nearbyCentres } = Route.useLoaderData();
  return (
    <main className="min-h-screen bg-background">
      <section className="border-b border-border bg-gradient-to-b from-primary/5 to-background">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_420px] lg:items-center">
          <div>
            <Link to="/$city" params={{ city: "delhi" }} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" /> Delhi cataract care
            </Link>
            <p className="mt-6 text-sm font-medium uppercase tracking-wide text-primary">{location.zone} · Local eye care</p>
            <h1 className="mt-2 text-3xl font-bold leading-tight text-foreground sm:text-4xl">Cataract Surgery in {location.name}</h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Access trusted cataract surgeons, advanced diagnostics and premium lens options near {location.name}, {location.city}.
            </p>
            <Button asChild className="mt-7 gap-2">
              <a href="tel:+919999999999"><Phone className="h-4 w-4" /> Book FREE evaluation</a>
            </Button>
          </div>
          <img src={bannerImg} alt={`Cataract care near ${location.name}`} className="h-56 w-full rounded-2xl object-cover" width={1344} height={512} />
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
                <Link key={centre.slug} to="/centres/$slug" params={{ slug: centre.slug }} className="group block rounded-2xl border border-border bg-card p-5 transition hover:border-primary/50">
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
    </main>
  );
}