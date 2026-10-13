import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { FlacsFrame, FlacsEvidence, FlacsSources, FlacsSystemCards, flacsMeta } from "@/components/FlacsEducation";
import { findFlacsCompany, flacsSystems } from "@/lib/flacs-catalogue";

export const Route = createFileRoute("/flacs-companies/$company")({
  loader: ({ params }) => { const company = findFlacsCompany(params.company); if (!company) throw notFound(); return { company }; },
  head: ({ params }) => { const company = findFlacsCompany(params.company); return flacsMeta(company ? `${company.name} FLACS Laser Systems` : "FLACS Company Unavailable", company?.description ?? "Explore FLACS manufacturers and their documented laser platforms.", `/flacs-companies/${params.company}`); },
  component: FlacsCompanyPage,
});
function FlacsCompanyPage() {
  const { company } = Route.useLoaderData();
  return <FlacsFrame title={company.name} eyebrow="FLACS manufacturer guide" introduction={company.description}>
    <Button asChild variant="outline"><Link to="/flacs-systems">All companies & comparison matrix</Link></Button>
    <section className="mt-10"><h2 className="text-2xl font-semibold">Documented cataract laser platforms</h2><FlacsSystemCards systems={flacsSystems.filter(system => system.company === company.slug)} /></section>
    <section className="mt-10 border-t border-border pt-7"><h2 className="text-xl font-semibold">What to verify before treatment</h2><p className="mt-3 leading-7 text-muted-foreground">Company identity alone does not establish the equipment installed at a centre, the model's local indications or the surgeon's training. Ask for the exact platform, enabled cataract applications, current servicing and an itemised treatment estimate. Device selection and IOL selection are separate clinical decisions.</p></section>
    <FlacsEvidence /><FlacsSources sources={company.sources} />
  </FlacsFrame>;
}