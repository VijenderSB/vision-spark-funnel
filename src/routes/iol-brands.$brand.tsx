import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, Focus, Layers3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { iolBrandMap, type IolBrand, type IolManufacturer } from "@/lib/iol-catalogue";
import { absoluteUrl } from "@/lib/seo";
import { IolPriceEnquiry } from "@/components/IolPriceEnquiry";
import { getIolBrandBanner } from "@/lib/iol-banners";
import { getIolProductImage } from "@/lib/iol-product-images";

export const Route = createFileRoute("/iol-brands/$brand")({
  head: ({ params }) => {
    const brand = iolBrandMap[params.brand];
    const title = brand ? `${brand.name} IOL: Material, Features & Benefits` : "IOL Brand";
    const description = brand ? `Learn about ${brand.name} by ${brand.manufacturer.name}: lens type, material, key optical features and potential vision benefits.` : "Explore intraocular lens brand information.";
    const url = absoluteUrl(`/iol-brands/${params.brand}`);
    const productImage = getIolProductImage(params.brand);
    return {
      meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "article" }, { property: "og:url", content: url }, { name: "twitter:card", content: productImage ? "summary_large_image" : "summary" }],
      links: brand ? [{ rel: "canonical", href: url }] : [],
      scripts: brand ? [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "MedicalWebPage", name: title, description, url, about: { "@type": "MedicalDevice", name: brand.name, manufacturer: { "@type": "Organization", name: brand.manufacturer.name } } }) }] : [],
    };
  },
  loader: ({ params }) => {
    const brand = iolBrandMap[params.brand];
    if (!brand) throw notFound();
    return { brand, bannerImage: getIolBrandBanner(brand.type) };
  },
  component: BrandPage,
  notFoundComponent: () => <main className="mx-auto max-w-3xl px-6 py-24 text-center"><h1 className="text-3xl font-bold text-foreground">IOL brand not found</h1><Link to="/lens-options" className="mt-6 inline-block text-primary underline">Browse lens options</Link></main>,
  errorComponent: () => <main className="mx-auto max-w-3xl px-6 py-24 text-center"><h1 className="text-2xl font-bold text-foreground">This page could not load</h1><p className="mt-2 text-muted-foreground">Please refresh the page or return to lens options.</p></main>,
});

function BrandPage() {
  const loaderData = Route.useLoaderData() as { brand: IolBrand & { manufacturer: IolManufacturer }; bannerImage: string } | undefined;
  if (!loaderData) return null;
  const { brand, bannerImage } = loaderData;
  const manufacturer = brand.manufacturer;
  const productImage = getIolProductImage(brand.slug);
  const relatedBrands = manufacturer.brands.filter((item: IolBrand) => item.slug !== brand.slug);
  return (
    <main className="min-h-screen bg-background">
       <section className="relative isolate min-h-[430px] overflow-hidden border-b border-border bg-primary">
        <img src={bannerImage} alt={`${brand.type} intraocular lens illustration`} width={1600} height={704} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/10" />
         <div className="relative mx-auto flex min-h-[430px] max-w-5xl flex-col justify-end px-4 py-12 sm:px-6 sm:py-16">
          <Link to="/iol-manufacturers/$manufacturer" params={{ manufacturer: manufacturer.slug }} className="inline-flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground"><ArrowLeft className="h-4 w-4" /> {manufacturer.name} lenses</Link>
           <div className="mt-7 flex items-start gap-4"><div className="flex h-14 w-14 shrink-0 items-center justify-center bg-primary-foreground/10 text-primary-foreground"><Eye className="h-7 w-7" /></div><div><p className="text-sm font-medium uppercase text-accent-on-dark">{manufacturer.name} · {brand.type}</p><h1 className="mt-1 text-3xl font-bold text-primary-foreground sm:text-5xl">{brand.name} IOL</h1><p className="mt-4 max-w-3xl text-lg text-primary-foreground/80">Material, optical features and intended optical functions of the {brand.name} intraocular lens.</p><IolPriceEnquiry iolContext={`${brand.name} by ${manufacturer.name}`} size="lg" banner className="mt-6" /></div></div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        {productImage && (
          <div className="mb-10 grid items-center gap-8 border-b border-border pb-10 md:grid-cols-[minmax(0,1fr)_minmax(280px,420px)]">
            <div>
              <p className="text-sm font-semibold uppercase text-primary">Product image</p>
              <h2 className="mt-2 text-2xl font-semibold text-foreground">{brand.name} lens design</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">View the lens image alongside its optical type, material, features and intended optical functions. The surgeon should confirm the exact model and power selected for your eye.</p>
            </div>
            <div className="flex min-h-72 items-center justify-center bg-muted p-6">
              <img src={productImage.src} alt={productImage.alt} width={productImage.width} height={productImage.height} className="max-h-80 w-auto max-w-full object-contain" />
            </div>
          </div>
        )}
        <div className="grid gap-5 md:grid-cols-2">
          <Info icon={Layers3} label="Lens type" value={brand.type} />
          <Info icon={Focus} label="Material" value={manufacturer.material} />
          <Info icon={Eye} label="Key features" value={brand.feature} />
          <Info icon={CheckCircle2} label="Intended optical function" value={brand.benefit} />
        </div>

        <div className="mt-12 border-t border-border pt-10"><h2 className="text-2xl font-semibold text-foreground">Who may consider {brand.name}?</h2><p className="mt-3 leading-relaxed text-muted-foreground">This {brand.type.toLowerCase()} lens may be discussed when its visual range and optical profile match the patient's daily activities, spectacle goals and eye health. A cataract surgeon must confirm suitability after corneal measurements, retinal evaluation and biometry.</p></div>

         {relatedBrands.length > 0 && <div className="mt-12"><h2 className="text-2xl font-semibold text-foreground">Other {manufacturer.name} IOL brands</h2><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{relatedBrands.map((item: IolBrand) => <Link key={item.slug} to="/iol-brands/$brand" params={{ brand: item.slug }} className="group border border-border bg-card p-5 transition hover:border-primary/50 hover:shadow-[var(--shadow-soft)]"><p className="font-semibold text-foreground">{item.name}</p><p className="mt-1 text-sm text-muted-foreground">{item.type}</p><span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">View details <ArrowRight className="h-4 w-4" /></span></Link>)}</div></div>}

        <div className="mt-12 rounded-2xl bg-secondary p-6 sm:flex sm:items-center sm:justify-between"><div><h2 className="text-xl font-semibold text-foreground">Compare before choosing</h2><p className="mt-1 text-sm text-muted-foreground">Review monofocal, EDOF, multifocal, trifocal and toric options with a surgeon.</p></div><Button asChild className="mt-4 sm:mt-0"><Link to="/lens-options">Compare IOL types</Link></Button></div>
        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">This page provides general educational information, not a prescription or guarantee of visual outcome. Availability and specifications may change. Brand names belong to their respective owners.</p>
        <section className="mt-8 border-t border-border pt-6"><h2 className="text-xl font-semibold text-foreground">Limitations and model verification</h2><p className="mt-3 leading-7 text-muted-foreground">Glare, halos, reduced contrast, residual prescription and continued spectacle needs are possible. Suitability depends on the individual eye. Family-level material descriptions may not apply to every model: confirm the exact model’s current manufacturer instructions, indications, contraindications and local regulatory availability. Inclusion does not establish superiority or endorsement.</p></section>
      </section>
    </main>
  );
}

function Info({ icon: Icon, label, value }: { icon: typeof Eye; label: string; value: string }) {
   return <div className="border-t-4 border-primary bg-card p-6 shadow-[var(--shadow-soft)]"><div className="flex h-10 w-10 items-center justify-center bg-secondary text-primary"><Icon className="h-5 w-5" /></div><p className="mt-4 text-xs font-semibold uppercase text-primary">{label}</p><p className="mt-2 leading-relaxed text-muted-foreground">{value}</p></div>;
}