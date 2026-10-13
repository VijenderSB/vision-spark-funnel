import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { FlacsComparison } from "@/components/FlacsComparison";
import { FlacsFrame, FlacsEvidence, FlacsSystemCards, FlacsQuestions, flacsMeta } from "@/components/FlacsEducation";
import { flacsCompanies, flacsSystems, flacsTechnologies } from "@/lib/flacs-catalogue";

export const Route = createFileRoute("/flacs-systems/")({
  head: () => flacsMeta("FLACS Laser Systems, Brands & Comparison", "Compare seven documented femtosecond cataract laser models, five manufacturers, imaging, docking, features, potential benefits and limitations.", "/flacs-systems"),
  component: FlacsDirectory,
});
function FlacsDirectory() {
  return <FlacsFrame title="FLACS laser systems" eyebrow="Brands · companies · technology" introduction="Femtosecond laser-assisted cataract surgery uses an image-guided laser for selected steps—not for the entire operation. Compare device designs and discuss their relevance to your eye with an ophthalmologist.">
    <FlacsComparison />
    <FlacsEvidence />
    <section className="mt-12"><h2 className="text-2xl font-semibold">FLACS technology types</h2><p className="mt-3 text-muted-foreground">These are overlapping imaging, energy and workflow categories, not mutually exclusive operations.</p><div className="mt-6 grid gap-x-8 md:grid-cols-2">{flacsTechnologies.map(technology => <Link key={technology.slug} to="/flacs-technologies/$technology" params={{ technology: technology.slug }} className="border-t border-border py-5"><h3 className="flex items-start justify-between gap-3 text-lg font-semibold text-primary">{technology.name}<ArrowUpRight className="size-5 shrink-0" /></h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{technology.summary}</p></Link>)}</div></section>
    <section className="mt-10"><h2 className="text-2xl font-semibold">Company directory</h2><div className="mt-5 grid gap-x-8 md:grid-cols-2">{flacsCompanies.map(company => <Link key={company.slug} to="/flacs-companies/$company" params={{ company: company.slug }} className="border-t border-border py-5"><h3 className="flex items-center justify-between gap-3 font-semibold text-primary">{company.name}<ArrowUpRight className="size-4 shrink-0" /></h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{company.description}</p></Link>)}</div></section>
    <section className="mt-12"><h2 className="text-2xl font-semibold">System features & potential benefits</h2><FlacsSystemCards systems={flacsSystems} /></section>
    <div className="mt-10"><FlacsQuestions /></div>
  </FlacsFrame>;
}