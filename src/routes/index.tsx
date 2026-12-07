import { EYE_CENTRES_ENABLED } from "@/lib/site-features";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Eye, ShieldCheck, Stethoscope, Cpu, ArrowRight, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { pageMeta } from "@/lib/seo";
import heroAsset from "@/assets/hero-precision-eye-surgery.png.asset.json";
import micsAsset from "@/assets/mics-surgery.png.asset.json";
import roboticAsset from "@/assets/robotic-assisted-mics.png.asset.json";
import asphericAsset from "@/assets/aspheric-iol.png.asset.json";
import multifocalAsset from "@/assets/multifocal-iol.png.asset.json";
import edofAsset from "@/assets/edof-iol.png.asset.json";
import { centreList } from "@/lib/centres";
import { ScreeningEnquiryForm } from "@/components/ScreeningEnquiryForm";

export const Route = createFileRoute("/")({
  head: () => {
    const metadata = pageMeta("CataractRx | Cataract Surgery, Lens & Insurance Information", "Patient education about cataract symptoms, surgery methods, intraocular lens choices, risks, recovery and insurance checks in India.", "/");
    return { ...metadata, meta: [...metadata.meta, { property: "og:image", content: heroAsset.url }, { name: "twitter:image", content: heroAsset.url }] };
  },
  component: HomePage,
});

const lenses = [
  { name: "Monofocal / Aspheric IOL", image: asphericAsset.url, text: "Usually targets one distance. Glasses may be needed for reading or other tasks. An aspheric design modifies the optical profile." },
  { name: "Multifocal / Trifocal IOL", image: multifocalAsset.url, text: "Provides multiple focal points for selected eyes. Halos, glare and reduced contrast can occur; glasses may still be needed." },
  { name: "EDOF IOL", image: edofAsset.url, text: "Extends the range of focus, often towards intermediate vision. Near glasses and visual side effects remain possible; performance varies by model." },
];
const faqs = [
  { q: "When is cataract surgery considered?", a: "An ophthalmologist assesses whether lens clouding affects daily activities and whether expected benefits outweigh the risks. Symptoms can also have other causes, so an examination is needed." },
  { q: "Is cataract surgery painless or risk-free?", a: "Anaesthesia is used to limit discomfort, but pressure or discomfort can occur. Risks include infection, inflammation, retinal problems, lens-position problems and an unexpected visual result. Discuss your individual risks before consenting." },
  { q: "Will I still need glasses?", a: "Possibly. Lens design, the selected focus target, residual prescription, retinal health and healing affect spectacle needs. No lens guarantees spectacle independence." },
  { q: "How long does recovery take?", a: "Recovery varies by procedure and eye health. Follow your surgeon’s instructions for medicines, follow-up, driving, work and activity. Sudden vision loss, severe pain, worsening redness or new flashes require urgent assessment." },
  { q: "Can clouding develop again after surgery?", a: "The removed natural lens cannot develop cataract again. The capsule behind the implanted lens can become cloudy (posterior capsule opacification); your ophthalmologist can assess whether treatment is needed." },
  { q: "Does insurance or a government panel cover surgery?", a: "Coverage depends on the policy or scheme, waiting periods, hospital and surgeon empanelment, lens limits and written pre-authorisation. Confirm the approved amount and any patient-payable charges directly before admission." },
];

function HomePage() {
  return <main className="bg-background text-foreground">
    <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
      <img src={heroAsset.url} alt="Surgeon performing precision eye surgery through a surgical microscope in a modern operating room, shown for illustration" width={1983} height={793} fetchPriority="high" className="absolute inset-x-0 top-[-45px] h-[269px] w-full object-cover object-[88%_55%] sm:top-[-20%] sm:h-[120%] sm:object-right lg:right-auto lg:w-[calc(50%_+_30rem)] lg:[-webkit-mask-image:linear-gradient(to_right,#000_58%,transparent)] lg:[mask-image:linear-gradient(to_right,#000_58%,transparent)]" />
      <div className="absolute inset-x-0 top-0 h-56 bg-[linear-gradient(to_bottom,transparent_60%,var(--primary))] sm:hidden" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-primary via-primary/90 to-primary/40 sm:block" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 pt-64 pb-10 sm:px-6 sm:py-12 lg:grid-cols-[minmax(0,1fr)_390px] lg:gap-12 lg:py-14">
        <div>
        <p className="text-sm font-semibold uppercase text-accent-on-dark">Patient education · India</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold sm:text-5xl">CataractRx</h1>
        <p className="mt-5 max-w-2xl text-xl leading-8">Cataract surgery, lens choices and insurance information</p>
        <p className="mt-4 max-w-2xl leading-7 text-primary-foreground/85">Understand the options, limitations and questions to discuss with an ophthalmologist before making a treatment decision.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Button asChild variant="secondary" size="lg"><Link to="/about-cataract">About cataract <ArrowRight /></Link></Button><Button asChild variant="secondary" size="lg"><Link to="/lens-options">Compare IOL types</Link></Button></div>
        <p className="mt-8 max-w-2xl pr-16 text-sm text-primary-foreground/80 sm:pr-0">General information, not a diagnosis or treatment recommendation. Images illustrate topics and do not establish a hospital’s equipment or a patient’s outcome.</p>
        </div>
        <ScreeningEnquiryForm tone="glass" />
      </div>
    </section>
    <section className="border-b border-border py-14 sm:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6"><p className="text-xs font-semibold uppercase text-primary">Symptoms</p><h2 className="mt-2 text-3xl font-semibold">Changes in vision worth checking</h2><p className="mt-4 max-w-3xl leading-7 text-muted-foreground">Blur, glare, faded colours and difficulty reading or driving can occur with cataract or other eye conditions. Seek an examination rather than relying on a symptom checklist.</p><div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{["Blurred vision", "Glare around lights", "Difficulty reading", "Night-driving difficulties", "Faded colours", "Frequent prescription changes"].map(x => <div key={x} className="flex items-center gap-3 border border-border bg-card p-4"><Eye className="h-5 w-5 shrink-0 text-primary" /><p>{x}</p></div>)}</div></div></section>
    <section className="py-14 sm:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6"><p className="text-xs font-semibold uppercase text-primary">Surgical methods</p><h2 className="mt-2 text-3xl font-semibold">MICS and laser-assisted surgery</h2><p className="mt-4 max-w-3xl leading-7 text-muted-foreground">The surgeon determines which method is appropriate after examining the eye. A laser or image-guidance system does not make surgery risk-free or guarantee a better visual outcome.</p><div className="mt-8 grid gap-6 lg:grid-cols-2"><article className="overflow-hidden border border-border bg-card"><img src={micsAsset.url} alt="Illustration of intraocular lens placement through a micro incision" width={1600} height={900} className="aspect-video w-full object-cover object-center" loading="lazy" /><div className="p-6"><Stethoscope className="h-6 w-6 text-primary" /><p className="mt-4 text-xs uppercase text-muted-foreground">Option 1</p><h3 className="mt-2 text-2xl font-semibold">MICS — Micro Incision Cataract Surgery</h3><p className="mt-3 leading-7 text-muted-foreground">The cloudy natural lens is removed through a small incision and replaced with an IOL. Incision size, ultrasound use and the need for sutures depend on the technique and clinical circumstances.</p></div></article><article className="overflow-hidden border border-border bg-card"><img src={roboticAsset.url} alt="Laser-assisted surgical setup shown for educational illustration, not a treatment outcome" width={1672} height={941} className="aspect-video w-full object-cover object-center" loading="lazy" /><div className="p-6"><Cpu className="h-6 w-6 text-primary" /><p className="mt-4 text-xs uppercase text-muted-foreground">Option 2</p><h3 className="mt-2 text-2xl font-semibold">Robotic Assisted MICS</h3><p className="mt-3 leading-7 text-muted-foreground">This term may describe laser-assisted or image-guided steps within cataract surgery. It is not an autonomous operation: the surgeon remains responsible, and the exact system, indications, risks and additional charges should be clarified.</p></div></article></div><Button asChild variant="outline" className="mt-6"><Link to="/cataract-technologies">Read about surgery methods <ArrowRight /></Link></Button></div></section>
    <section className="border-y border-border bg-secondary py-14 sm:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6"><p className="text-xs font-semibold uppercase text-primary">Lens options</p><h2 className="mt-2 text-3xl font-semibold">Different optics, different trade-offs</h2><div className="mt-8 grid gap-5 lg:grid-cols-3">{lenses.map(l => <article key={l.name} className="border border-border bg-card p-6"><img src={l.image} alt={`${l.name} illustration`} className="h-32 w-full object-contain" loading="lazy" /><h3 className="mt-5 text-xl font-semibold">{l.name}</h3><p className="mt-3 leading-7 text-muted-foreground">{l.text}</p></article>)}</div><p className="mt-5 text-sm text-muted-foreground">Toric options may address suitable corneal astigmatism. Brand inclusion is educational, not an endorsement; exact model specifications require confirmation.</p></div></section>
    <section className="py-14 sm:py-16"><div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2"><div><ShieldCheck className="h-7 w-7 text-primary" /><h2 className="mt-4 text-2xl font-semibold">Insurance and government schemes</h2><p className="mt-4 leading-7 text-muted-foreground">Ask your insurer or scheme office about waiting periods, cataract limits, current empanelment, pre-authorisation and patient-payable items. A directory listing is not confirmation of cashless acceptance.</p><Button asChild variant="outline" className="mt-5"><Link to="/cashless-mediclaim">Insurance information</Link></Button></div><div><h2 className="text-2xl font-semibold">Before giving consent</h2><ul className="mt-4 list-disc space-y-3 pl-5 text-muted-foreground">{["Ask why surgery is recommended and what alternatives exist.", "Discuss individual risks, realistic outcomes and possible spectacle needs.", "Confirm the surgeon, exact IOL model and written itemised estimate.", "Get follow-up instructions and an emergency contact from the treating centre."].map(x => <li key={x}>{x}</li>)}</ul></div></div></section>
    {EYE_CENTRES_ENABLED && <section className="border-y border-border bg-secondary py-14"><div className="mx-auto max-w-7xl px-4 sm:px-6"><h2 className="text-2xl font-semibold">Eye-centre directory</h2><p className="mt-3 text-muted-foreground">Listings are not rankings, referrals or endorsements. Confirm current services and professional registration directly.</p><div className="mt-6 grid gap-4 lg:grid-cols-3">{centreList.map(c => <Link key={c.slug} to="/centres/$slug" params={{ slug: c.slug }} className="flex items-center gap-3 border border-border bg-card p-5"><Building2 className="h-5 w-5 shrink-0 text-primary" /><span className="font-medium">{c.name}</span></Link>)}</div></div></section>}
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6"><h2 className="text-3xl font-semibold">Frequently asked questions</h2><Accordion type="single" collapsible className="mt-6">{faqs.map((f,i) => <AccordionItem key={f.q} value={String(i)}><AccordionTrigger className="text-left">{f.q}</AccordionTrigger><AccordionContent className="leading-7 text-muted-foreground">{f.a}</AccordionContent></AccordionItem>)}</Accordion></section>
  </main>;
}
