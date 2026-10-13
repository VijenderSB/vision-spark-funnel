import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { filterFlacsSystems, flacsCompanies, flacsTechnologies, findFlacsCompany } from "@/lib/flacs-catalogue";

export function FlacsComparison() {
  const [query, setQuery] = useState("");
  const [company, setCompany] = useState("all");
  const [technology, setTechnology] = useState("all");
  const systems = filterFlacsSystems(query, company, technology);
  return <section aria-labelledby="flacs-comparison-title">
    <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-semibold uppercase text-primary">Technology directory</p><h2 id="flacs-comparison-title" className="mt-2 text-2xl font-semibold sm:text-3xl">FLACS comparison matrix</h2></div><p aria-live="polite" className="text-sm text-muted-foreground">{systems.length} of 7 systems</p></div>
    <p className="mt-3 max-w-4xl text-sm leading-6 text-muted-foreground">Compare documented imaging, interfaces, laser steps and workflow features—not rankings or guaranteed outcomes. Earlier models remain included for patients checking installed equipment.</p>
    <div className="mt-6 grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
      <div><label htmlFor="flacs-search" className="mb-2 block text-sm font-medium">System or feature</label><div className="relative"><Search className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted-foreground" /><Input id="flacs-search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search models, imaging…" className="pl-9" /></div></div>
      <div><label id="flacs-company-label" className="mb-2 block text-sm font-medium">Company</label><Select value={company} onValueChange={setCompany}><SelectTrigger aria-labelledby="flacs-company-label"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All companies</SelectItem>{flacsCompanies.map(item => <SelectItem key={item.slug} value={item.slug}>{item.name}</SelectItem>)}</SelectContent></Select></div>
      <div><label id="flacs-technology-label" className="mb-2 block text-sm font-medium">Technology</label><Select value={technology} onValueChange={setTechnology}><SelectTrigger aria-labelledby="flacs-technology-label"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All technologies</SelectItem>{flacsTechnologies.map(item => <SelectItem key={item.slug} value={item.slug}>{item.name}</SelectItem>)}</SelectContent></Select></div>
      <Button variant="outline" size="icon" aria-label="Reset comparison filters" title="Reset comparison filters" onClick={() => { setQuery(""); setCompany("all"); setTechnology("all"); }}><RotateCcw className="size-4" /></Button>
    </div>
    <div className="mt-6 rounded-lg border border-border bg-card">
      <Table className="min-w-[2020px] text-sm">
        <TableCaption className="px-4 pb-4 text-left">All entries assist selected steps only. Lens removal and IOL implantation remain surgeon-controlled. Functions depend on local indications, configuration and training.</TableCaption>
        <TableHeader className="bg-secondary"><TableRow>{["System / company", "Imaging", "Patient interface", "Laser delivery", "Cataract steps", "Astigmatism features", "Workflow / generation", "Potential benefits", "Key limitations"].map(title => <TableHead key={title} scope="col" className="w-56 px-4 py-4 text-foreground">{title}</TableHead>)}</TableRow></TableHeader>
        <TableBody>{systems.map(system => <TableRow key={system.slug}>
          <TableCell className="sticky left-0 z-10 w-56 bg-card p-4 align-top"><Link to="/flacs-systems/$system" params={{ system: system.slug }} className="font-semibold text-primary underline underline-offset-4">{system.name}</Link><Link to="/flacs-companies/$company" params={{ company: system.company }} className="mt-2 block text-xs text-muted-foreground underline underline-offset-4">{findFlacsCompany(system.company)?.name}</Link></TableCell>
          {[system.imaging, system.docking, system.energy, system.steps, system.astigmatism].map((value, index) => <TableCell key={index} className="p-4 align-top leading-6 text-muted-foreground">{value}</TableCell>)}
          <TableCell className="p-4 align-top leading-6 text-muted-foreground">{system.workflow}<p className="mt-2 text-xs">{system.generation}</p></TableCell>
          <TableCell className="p-4 align-top leading-6 text-muted-foreground">{system.benefits[0]}</TableCell>
          <TableCell className="p-4 align-top leading-6 text-muted-foreground">{system.limitations[0]}</TableCell>
        </TableRow>)}{systems.length === 0 && <TableRow><TableCell colSpan={9} className="p-8">No systems match these filters.</TableCell></TableRow>}</TableBody>
      </Table>
    </div>
  </section>;
}