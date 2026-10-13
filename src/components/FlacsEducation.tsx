import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, ScanEye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageBanner } from "@/components/PageBanner";
import banner from "@/assets/banner-cataract-technology.png.asset.json";
import { flacsEvidence, flacsEvidenceSummary, flacsAvailability, findFlacsCompany, type FlacsSource, type FlacsSystem } from "@/lib/flacs-catalogue";
import { pageMeta } from "@/lib/seo";

export function flacsMeta(title: string, description: string, path: string) {
  return pageMeta(`${title} | CataractRx`, description, path);
}

export function FlacsFrame({ title, eyebrow, introduction, children }: { title: string; eyebrow: string; introduction: string; children: ReactNode }) {
  return <main className="bg-background text-foreground">
    <PageBanner image={banner.url} alt="Illustration of cataract laser surgical equipment">
      <Link to="/cataract-technologies" className="inline-flex items-center gap-2 text-sm text-primary-foreground/85"><ArrowLeft className="size-4" /> Surgery technologies</Link>
      <p className="mt-6 text-xs font-semibold uppercase text-accent-on-dark">{eyebrow}</p>
      <h1 className="mt-3 max-w-4xl text-3xl font-semibold text-primary-foreground sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-3xl leading-7 text-primary-foreground/85">{introduction}</p>
    </PageBanner>
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">{children}</div>
  </main>;
}

export function FlacsEvidence() {
  return <section className="mt-12 border-y border-border bg-secondary px-5 py-7 sm:px-8">
    <h2 className="text-xl font-semibold">What clinical evidence says</h2>
    <p className="mt-3 max-w-5xl leading-7 text-muted-foreground">{flacsEvidenceSummary}</p>
    <a href={flacsEvidence.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-start gap-2 text-sm font-medium text-primary underline underline-offset-4">{flacsEvidence.label}<ArrowUpRight className="size-4 shrink-0" /></a>
    <h3 className="mt-6 font-semibold">Local availability & suitability</h3>
    <p className="mt-2 max-w-5xl text-sm leading-6 text-muted-foreground">{flacsAvailability}</p>
  </section>;
}

export function FlacsSources({ sources }: { sources: FlacsSource[] }) {
  return <section className="mt-10 border-t border-border pt-7"><h2 className="text-xl font-semibold">Sources & model verification</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Research reviewed 13 October 2026. Manufacturer pages describe device capabilities, not independent proof of patient benefit. Follow the exact model's current instructions for use.</p><ul className="mt-4 space-y-3">{sources.map(source => <li key={source.url}><a className="inline-flex items-start gap-2 text-sm text-primary underline underline-offset-4" href={source.url} target="_blank" rel="noopener noreferrer">{source.label}<ArrowUpRight className="size-4 shrink-0" /></a></li>)}</ul></section>;
}

export function FlacsSystemCards({ systems }: { systems: FlacsSystem[] }) {
  return <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{systems.map(system => <article key={system.slug} className="flex flex-col rounded-lg border border-border bg-card p-6">
    <div className="flex items-center gap-2 text-xs font-semibold uppercase text-primary"><ScanEye className="size-4" />{findFlacsCompany(system.company)?.name}</div>
    <h3 className="mt-3 text-xl font-semibold">{system.name}</h3>
    <p className="mt-2 text-xs leading-5 text-muted-foreground">{system.generation}</p>
    <p className="mt-4 flex-1 text-sm leading-6 text-muted-foreground">{system.summary}</p>
    <Button asChild variant="outline" className="mt-5 self-start"><Link to="/flacs-systems/$system" params={{ system: system.slug }}>Features & limitations <ArrowUpRight /></Link></Button>
  </article>)}</div>;
}

export function FlacsPointSection({ title, points }: { title: string; points: string[] }) {
  return <section className="border-t border-border py-7"><h2 className="text-xl font-semibold">{title}</h2><ul className="mt-4 list-disc space-y-3 pl-5 text-muted-foreground">{points.map(point => <li className="leading-7" key={point}>{point}</li>)}</ul></section>;
}

export function FlacsQuestions() {
  return <FlacsPointSection title="Questions for the treating provider" points={[
    "What exact laser model, software version and cataract modules will be used?",
    "Which steps will use the laser, and which will be performed manually or with ultrasound?",
    "Does my pupil size, cornea, lens stability or eye pressure affect docking and suitability?",
    "What is the backup plan if docking, imaging or a laser cut cannot be completed?",
    "What are the itemised additional charges and written insurance or scheme coverage limits?",
    "Why is laser assistance appropriate for my eye compared with standard phacoemulsification?",
  ]} />;
}