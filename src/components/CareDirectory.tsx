import { useState } from "react";
import { Building2, ExternalLink, MapPin, RotateCcw, Search, Stethoscope } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { careTechnologies, filterCareProviders, filterCareSurgeons, type CareProvider, type CareSource } from "@/lib/care-filter";

function SourceLink({ source, label }: { source: CareSource; label?: string }) {
  return <a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-primary underline underline-offset-4">{label ?? source.label}<ExternalLink className="size-3 shrink-0" aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>;
}

export function CareDirectory({ providers, reviewedAt }: { providers: CareProvider[]; reviewedAt: string }) {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("all");
  const [technology, setTechnology] = useState("all");
  const [view, setView] = useState("providers");
  const cities = [...new Set(providers.map(provider => provider.city))].sort();
  const matches = filterCareProviders(providers, query, city, technology);
  const surgeons = filterCareSurgeons(providers, query, city, technology);
  const count = view === "providers" ? matches.length : surgeons.length;
  const reset = () => { setQuery(""); setCity("all"); setTechnology("all"); };

  return <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12" aria-labelledby="care-directory-title">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div><p className="text-xs font-semibold uppercase text-primary">Provider directory</p><h2 id="care-directory-title" className="mt-2 text-2xl font-semibold">Eye hospitals, clinics & surgeons</h2></div>
      <p className="text-xs text-muted-foreground">Official sources reviewed {reviewedAt}</p>
    </div>
    <div className="mt-6 grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_auto]">
      <div><label htmlFor="care-search" className="mb-2 block text-sm font-medium">Clinic, hospital or surgeon</label><div className="relative"><Search className="pointer-events-none absolute left-3 top-2.5 size-4 text-muted-foreground" /><Input id="care-search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search names or neighbourhoods" className="pl-9" /></div></div>
      <div><label id="care-city-label" className="mb-2 block text-sm font-medium">City</label><Select value={city} onValueChange={setCity}><SelectTrigger aria-labelledby="care-city-label"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All cities</SelectItem>{cities.map(name => <SelectItem key={name} value={name}>{name}</SelectItem>)}</SelectContent></Select></div>
      <div><label id="care-technology-label" className="mb-2 block text-sm font-medium">Cataract technology</label><Select value={technology} onValueChange={setTechnology}><SelectTrigger aria-labelledby="care-technology-label"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All technologies</SelectItem>{careTechnologies.map(item => <SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>)}</SelectContent></Select></div>
      <Button variant="outline" size="icon" aria-label="Reset care filters" title="Reset care filters" onClick={reset}><RotateCcw className="size-4" /></Button>
    </div>
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
      <Tabs value={view} onValueChange={setView}><TabsList><TabsTrigger value="providers"><Building2 className="mr-2 size-4" />Hospitals & clinics</TabsTrigger><TabsTrigger value="surgeons"><Stethoscope className="mr-2 size-4" />Surgeons</TabsTrigger></TabsList></Tabs>
      <p role="status" className="text-sm text-muted-foreground">{count} {view === "providers" ? "locations" : "surgeon listings"} found</p>
    </div>
    <p className="mt-4 text-sm leading-6 text-muted-foreground">Technology filters include branch-documented and provider-level services. “Provider-level” does not confirm equipment or surgeon availability at the listed branch; confirm directly. Missing information does not mean a service is unavailable.</p>

    {count === 0 ? <div className="py-16 text-center"><Search className="mx-auto size-8 text-muted-foreground" /><h3 className="mt-4 text-lg font-semibold">No matching {view === "providers" ? "locations" : "surgeons"}</h3><p className="mt-2 text-sm text-muted-foreground">This directory is a selected list, not a complete register of Indian eye-care providers.</p><Button className="mt-5" variant="outline" onClick={reset}>Clear filters</Button></div> :
    <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {view === "providers" ? matches.map(provider => <article key={provider.id} className="flex min-w-0 flex-col rounded-lg border border-border bg-card p-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase text-muted-foreground"><Building2 className="size-4 shrink-0" />{provider.kind}</div>
        <h3 className="mt-3 text-xl font-semibold">{provider.name}</h3><p className="mt-1 text-sm text-muted-foreground">{provider.branch}</p>
        <p className="mt-4 flex items-start gap-2 text-sm leading-6"><MapPin className="mt-1 size-4 shrink-0 text-primary" /><span>{provider.location}<span className="block font-medium">{provider.city}</span></span></p>
        <div className="mt-4 border-t border-border pt-4"><p className="text-xs font-semibold uppercase text-muted-foreground">Documented cataract services</p><ul className="mt-2 space-y-2">{provider.technologies.map(item => <li key={item.id} className="text-sm"><p className="font-medium">{careTechnologies.find(technology => technology.id === item.id)?.name}</p><p className="text-xs text-muted-foreground">{item.scope === "branch" ? "Branch-documented" : "Provider-level · confirm at this branch"}</p><SourceLink source={item.source} label="Service source" /></li>)}</ul>{provider.technologies.length === 0 && <p className="mt-2 text-sm text-muted-foreground">Technology not verified for this listing.</p>}</div>
        <div className="mt-4 border-t border-border pt-4"><p className="text-xs font-semibold uppercase text-muted-foreground">Listed surgeon{provider.surgeons.length === 1 ? "" : "s"}</p>{provider.surgeons.length ? provider.surgeons.map(surgeon => <div key={surgeon.name} className="mt-2"><p className="text-sm font-medium">{surgeon.name}</p><p className="text-xs leading-5 text-muted-foreground">{surgeon.scope === "provider" ? "Provider affiliation · branch availability unverified" : "Listed at this branch"}</p><SourceLink source={surgeon.source} label="Official profile" /></div>) : <p className="mt-2 text-sm text-muted-foreground">Ask the hospital for its current cataract team.</p>}</div>
        <div className="mt-auto pt-5"><Button asChild variant="outline" className="w-full"><a href={provider.source.url} target="_blank" rel="noopener noreferrer">Official provider page<ExternalLink className="size-4" /><span className="sr-only"> (opens in a new tab)</span></a></Button></div>
      </article>) : surgeons.map(surgeon => <article key={`${surgeon.provider.id}-${surgeon.name}`} className="flex min-w-0 flex-col rounded-lg border border-border bg-card p-5">
        <Stethoscope className="size-6 text-primary" /><h3 className="mt-3 text-xl font-semibold">{surgeon.name}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{surgeon.focus}</p><p className="mt-4 font-medium">{surgeon.provider.name}</p><p className="mt-1 text-sm text-muted-foreground">{surgeon.provider.branch} · {surgeon.provider.city}</p><p className="mt-3 text-xs leading-5 text-muted-foreground">{surgeon.scope === "branch" ? "Official profile lists this location." : "Provider-level affiliation; confirm the consulting location."} Technology results refer to the provider, not evidence that this surgeon uses a particular system.</p><div className="mt-auto pt-5"><Button asChild variant="outline" className="w-full"><a href={surgeon.source.url} target="_blank" rel="noopener noreferrer">Official surgeon profile<ExternalLink className="size-4" /><span className="sr-only"> (opens in a new tab)</span></a></Button></div>
      </article>)}
    </div>}

    <div className="mt-10 border-t border-border pt-6"><h2 className="text-lg font-semibold">Before arranging care</h2><p className="mt-3 max-w-4xl text-sm leading-6 text-muted-foreground">Listings reproduce official provider information, not independent verification of medical registration, credentials, equipment or outcomes. Check the clinician’s registration, exact facility, current availability, follow-up arrangements, itemised estimate and any insurer authorisation directly. Inclusion is not a ranking, endorsement or appointment confirmation.</p><div className="mt-4 flex flex-wrap gap-5 text-sm"><Link to="/flacs-systems" className="text-primary underline underline-offset-4">Compare FLACS systems</Link><Link to="/cashless-mediclaim" className="text-primary underline underline-offset-4">Insurance information</Link><Link to="/lens-options" className="text-primary underline underline-offset-4">Understand lens options</Link></div></div>
  </section>;
}