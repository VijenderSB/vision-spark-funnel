import { PageBanner } from "@/components/PageBanner";
import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { cityList, type City } from "@/lib/cities";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/cataract-surgery-cities")({
  head: () => pageMeta("Cataract Surgery Information by City in India | CataractRx", "Neutral cataract surgery guides for major Indian cities: lens choices, technology, cost factors, insurance and CGHS questions to ask locally.", "/cataract-surgery-cities"),
  component: CitiesPage,
});

function CitiesPage() {
  const seen = new Set<string>();
  const unique = cityList.filter((c) => (seen.has(c.name) ? false : (seen.add(c.name), true)));
  const byState = unique.reduce<Record<string, City[]>>((acc, c) => { (acc[c.state] ??= []).push(c); return acc; }, {});
  const states = Object.keys(byState).sort();
  return (
    <main>
      <PageBanner maxWidth="max-w-7xl">
      <p className="text-xs font-semibold uppercase text-accent-on-dark">Cities in India</p>
      <h1 className="mt-2 text-3xl font-semibold text-primary-foreground sm:text-4xl">Cataract surgery information by city</h1>
      <p className="mt-4 max-w-3xl leading-7 text-primary-foreground/85">Each city guide explains lens categories, surgery technologies, cost factors and insurance questions. These pages are for awareness only and do not list, rank or recommend any hospital or surgeon.</p>
      </PageBanner>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {states.map((state) => (
          <section key={state} className="border border-border bg-card p-5">
            <h2 className="flex items-center gap-2 font-semibold"><MapPin className="h-4 w-4 text-primary" />{state}</h2>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {(byState[state] ?? []).sort((a, b) => a.name.localeCompare(b.name)).map((c) => (
                <li key={c.slug}><Link to="/$city" params={{ city: c.slug }} className="text-muted-foreground hover:text-primary">{c.name}</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
