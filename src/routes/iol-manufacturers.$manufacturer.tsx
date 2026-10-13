import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, Factory, Layers3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { iolManufacturerMap, type IolManufacturer } from "@/lib/iol-catalogue";
import { absoluteUrl } from "@/lib/seo";
import { IolPriceEnquiry } from "@/components/IolPriceEnquiry";
import { getIolManufacturerBanner } from "@/lib/iol-banners";

export const Route = createFileRoute("/iol-manufacturers/$manufacturer")({
  head: ({ params }) => {
    const manufacturer = iolManufacturerMap[params.manufacturer];
    const title = manufacturer ? `${manufacturer.name} IOL Lenses & Brands` : "IOL Manufacturer";
    const description = manufacturer
      ? `Explore ${manufacturer.name} intraocular lens brands, types, materials, features and intended optical functions.`
      : "Explore intraocular lens manufacturers and brands.";
    const url = absoluteUrl(`/iol-manufacturers/${params.manufacturer}`);
    return {
      meta: [
        { title }, { name: "description", content: description },
        { property: "og:title", content: title }, { property: "og:description", content: description },
        { name: "twitter:card", content: "summary" }, { property: "og:type", content: "website" }, { property: "og:url", content: url },
      ],
      links: manufacturer ? [{ rel: "canonical", href: url }] : [],
      scripts: manufacturer ? [{ type: "application/ld+json", children: JSON.stringify({
        "@context": "https://schema.org", "@type": "ItemList", name: `${manufacturer.name} IOL brands`,
        itemListElement: manufacturer.brands.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, url: absoluteUrl(`/iol-brands/${item.slug}`) })),
      }) }] : [],
    };
  },
  loader: ({ params }) => {
    const manufacturer = iolManufacturerMap[params.manufacturer];
    if (!manufacturer) throw notFound();
    return { manufacturer, bannerImage: getIolManufacturerBanner() };
  },
  component: ManufacturerPage,
  notFoundComponent: () => <NotFound label="Manufacturer" />,
  errorComponent: () => <PageError />,
});

function ManufacturerPage() {
  const { manufacturer, bannerImage } = Route.useLoaderData() as { manufacturer: IolManufacturer; bannerImage: string };
  return (
    <main className="min-h-screen bg-background">
       <section className="relative isolate min-h-[430px] overflow-hidden border-b border-border bg-primary">
        <img src={bannerImage} alt="Intraocular lens research and manufacturing" width={1600} height={704} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/10" />
         <div className="relative mx-auto flex min-h-[430px] max-w-6xl flex-col justify-end px-4 py-12 sm:px-6 sm:py-16">
          <Link to="/lens-options" className="inline-flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground"><ArrowLeft className="h-4 w-4" /> All lens options</Link>
          <div className="mt-7 flex items-start gap-4">
             <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-primary-foreground/10 text-primary-foreground"><Factory className="h-7 w-7" /></div>
            <div><p className="text-sm font-medium uppercase tracking-wide text-accent-on-dark">IOL manufacturer</p><h1 className="mt-1 text-3xl font-bold text-primary-foreground sm:text-5xl">{manufacturer.name} IOL Lenses</h1><p className="mt-4 max-w-3xl text-lg text-primary-foreground/80">Read about {manufacturer.name} lens families; confirm exact specifications and Indian regulatory availability directly.</p><IolPriceEnquiry iolContext={`${manufacturer.name} IOL lenses`} size="lg" banner className="mt-6" /></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[['Lens types', manufacturer.types], ['Material', manufacturer.material], ['Key features', manufacturer.features], ['Intended optical function', manufacturer.benefits]].map(([label, value]) => (
             <div key={label} className="border-t-4 border-primary bg-card p-5 shadow-[var(--shadow-soft)]"><p className="text-xs font-semibold uppercase text-primary">{label}</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value}</p></div>
          ))}
        </div>
        <div className="mt-14 flex items-center gap-3"><Layers3 className="h-6 w-6 text-primary" /><h2 className="text-2xl font-semibold text-foreground sm:text-3xl">{manufacturer.name} brand pages</h2></div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {manufacturer.brands.map((item) => (
             <Link key={item.slug} to="/iol-brands/$brand" params={{ brand: item.slug }} className="group border border-border bg-card p-6 transition hover:border-primary/50 hover:shadow-[var(--shadow-soft)]">
              <p className="text-xs font-medium uppercase tracking-wide text-primary">{item.type}</p><h3 className="mt-2 text-xl font-semibold text-foreground">{item.name}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.benefit}</p><span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary">View brand details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
        <div className="mt-12 rounded-2xl bg-secondary p-6 sm:flex sm:items-center sm:justify-between"><div><h2 className="text-xl font-semibold text-foreground">Need help selecting an IOL?</h2><p className="mt-1 text-sm text-muted-foreground">Suitability depends on biometry, corneal and retinal health, lifestyle and the surgeon's assessment.</p></div><Button asChild className="mt-4 sm:mt-0"><Link to="/lens-options">Compare all lens types</Link></Button></div>
        <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />Brand availability varies by centre, power and regulatory supply. Inclusion is informational and does not imply endorsement.</p>
        <section className="mt-8 border-t border-border pt-6"><h2 className="text-xl font-semibold text-foreground">Limitations and model verification</h2><p className="mt-3 leading-7 text-muted-foreground">Glare, halos, reduced contrast, residual prescription and continued spectacle needs are possible. Suitability depends on the individual eye. Family-level material descriptions may not apply to every model: confirm the exact model’s current manufacturer instructions, indications, contraindications and local regulatory availability. Inclusion does not establish superiority or endorsement.</p></section>
      </section>
    </main>
  );
}

function NotFound({ label }: { label: string }) { return <main className="mx-auto max-w-3xl px-6 py-24 text-center"><h1 className="text-3xl font-bold text-foreground">{label} not found</h1><Link to="/lens-options" className="mt-6 inline-block text-primary underline">Browse lens options</Link></main>; }
function PageError() { return <main className="mx-auto max-w-3xl px-6 py-24 text-center"><h1 className="text-2xl font-bold text-foreground">This page could not load</h1><p className="mt-2 text-muted-foreground">Please refresh the page or return to lens options.</p></main>; }