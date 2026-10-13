import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { FlacsFrame, FlacsEvidence, FlacsSources, FlacsPointSection, FlacsQuestions, flacsMeta } from "@/components/FlacsEducation";
import { findFlacsSystem, findFlacsCompany, findFlacsTechnology } from "@/lib/flacs-catalogue";

export const Route = createFileRoute("/flacs-systems/$system")({
  loader: ({ params }) => { const system = findFlacsSystem(params.system); if (!system) throw notFound(); return { system }; },
  head: ({ params }) => { const system = findFlacsSystem(params.system); return flacsMeta(system ? `${system.name}: Features, Benefits & Limitations` : "FLACS System Unavailable", system?.summary ?? "Explore documented femtosecond cataract laser systems.", `/flacs-systems/${params.system}`); },
  component: FlacsSystemPage,
});
function FlacsSystemPage() {
  const { system } = Route.useLoaderData();
  const company = findFlacsCompany(system.company);
  const specifications = [["Imaging", system.imaging], ["Patient interface", system.docking], ["Laser delivery", system.energy], ["Cataract steps", system.steps], ["Astigmatism planning", system.astigmatism], ["Workflow / generation", `${system.workflow}. ${system.generation}.`]];
  return <FlacsFrame title={system.name} eyebrow={`${company?.name ?? "FLACS"} · System guide`} introduction={system.summary}>
    <div className="flex flex-wrap gap-3"><Button asChild variant="outline"><Link to="/flacs-systems">Compare all systems</Link></Button><Button asChild variant="outline"><Link to="/flacs-companies/$company" params={{ company: system.company }}>{company?.name ?? "Company"}</Link></Button></div>
    <section className="mt-10"><h2 className="text-2xl font-semibold">Technology at a glance</h2><dl className="mt-5 grid gap-x-10 md:grid-cols-2">{specifications.map(([label, value]) => <div key={label} className="border-t border-border py-5"><dt className="text-sm font-semibold text-primary">{label}</dt><dd className="mt-2 leading-7 text-muted-foreground">{value}</dd></div>)}</dl></section>
    <div className="mt-5 grid gap-x-10 lg:grid-cols-2"><FlacsPointSection title="Documented features" points={system.features} /><FlacsPointSection title="Potential procedural & workflow benefits" points={system.benefits} /></div>
    <FlacsPointSection title="Limitations & model-specific cautions" points={system.limitations} />
    <p className="text-sm leading-6 text-muted-foreground">These points are not an exhaustive contraindication list. Possible laser-stage problems include loss of suction, incomplete cuts, inaccurate surface detection and pupil constriction. Cataract surgery also carries risks such as infection, inflammation, capsule rupture and an unexpected visual result.</p>
    <section className="mt-8"><h2 className="text-xl font-semibold">Related technology categories</h2><div className="mt-4 flex flex-wrap gap-3">{system.technologies.map(slug => <Button key={slug} asChild variant="outline" className="h-auto whitespace-normal py-2 text-left"><Link to="/flacs-technologies/$technology" params={{ technology: slug }}>{findFlacsTechnology(slug)?.name}</Link></Button>)}</div></section>
    <FlacsEvidence /><div className="mt-8"><FlacsQuestions /></div><FlacsSources sources={system.sources} />
  </FlacsFrame>;
}