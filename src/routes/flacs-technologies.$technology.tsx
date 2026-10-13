import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { FlacsFrame, FlacsEvidence, FlacsSources, FlacsPointSection, FlacsSystemCards, flacsMeta } from "@/components/FlacsEducation";
import { findFlacsTechnology, flacsSystems } from "@/lib/flacs-catalogue";

export const Route = createFileRoute("/flacs-technologies/$technology")({
  loader: ({ params }) => { const technology = findFlacsTechnology(params.technology); if (!technology) throw notFound(); return { technology }; },
  head: ({ params }) => { const technology = findFlacsTechnology(params.technology); return flacsMeta(technology ? `${technology.name}: Features & Limitations` : "FLACS Technology Unavailable", technology?.summary ?? "Understand imaging, docking and laser-delivery technology used in FLACS.", `/flacs-technologies/${params.technology}`); },
  component: FlacsTechnologyPage,
});
function FlacsTechnologyPage() {
  const { technology } = Route.useLoaderData();
  const systems = flacsSystems.filter(system => system.technologies.includes(technology.slug));
  const sources = Array.from(new Map(systems.flatMap(system => system.sources).map(source => [source.url, source])).values());
  return <FlacsFrame title={technology.name} eyebrow="FLACS technology category" introduction={technology.summary}>
    <Button asChild variant="outline"><Link to="/flacs-systems">Compare technology across systems</Link></Button>
    <div className="mt-10 grid gap-x-10 lg:grid-cols-2"><FlacsPointSection title="Technical features" points={technology.features} /><FlacsPointSection title="Potential practical benefits" points={technology.benefits} /></div>
    <FlacsPointSection title="Limitations" points={technology.limitations} />
    <section className="mt-8"><h2 className="text-2xl font-semibold">Documented systems in this category</h2><FlacsSystemCards systems={systems} /></section>
    <FlacsEvidence /><FlacsSources sources={sources} />
  </FlacsFrame>;
}