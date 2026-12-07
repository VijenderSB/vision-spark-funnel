import { useState } from "react";
import logoAsset from "@/assets/cataractrx-logo-header.png.asset.json";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { regionalCityList } from "@/lib/cities";
import { centres } from "@/lib/centres";
import { microLocationGroups } from "@/lib/micro-locations";
import { EYE_CENTRES_ENABLED, FIND_CARE_ENABLED } from "@/lib/site-features";
import { forumLinks } from "@/components/ForumNavigation";


const cataractLinks = [
  { to: "/about-cataract", label: "Cataract overview" },
  { to: "/about-cataract/symptoms", label: "Symptoms" },
  { to: "/about-cataract/causes-risk-factors", label: "Causes & risk factors" },
  { to: "/about-cataract/diagnosis", label: "Diagnosis" },
  { to: "/about-cataract/treatment", label: "Treatment" },
] as const;

type MenuLink = { to: string; label: string };

function DesktopMenu({ label, links, wide = false, alignEnd = false }: { label: string; links: MenuLink[]; wide?: boolean; alignEnd?: boolean }) {
  return (
    <div className="group relative">
      <Button variant="ghost" size="sm" className="gap-1 px-2 text-sm font-medium uppercase tracking-wide">
        {label}<ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
      </Button>
      <div className={`invisible absolute top-full z-50 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 ${wide ? "right-0 w-[520px]" : alignEnd ? "right-0 w-64" : "left-0 w-64"}`}>
        <div className={`grid gap-1 border border-border bg-card p-3 shadow-[var(--shadow-elevated)] ${wide ? "grid-cols-2" : "grid-cols-1"}`}>
          {links.map((item) => (
            <Link key={`${item.to}-${item.label}`} to={item.to} className="border-l-2 border-transparent px-3 py-2.5 text-sm normal-case tracking-normal text-muted-foreground transition hover:border-primary hover:bg-secondary hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const cityLinks = regionalCityList.map((city) => ({ to: `/${city.slug}`, label: city.name }));
  const centreLinks = (EYE_CENTRES_ENABLED ? Object.values(centres) : []).map((centre) => ({ to: `/centres/${centre.slug}`, label: centre.name }));
  const locationLinks = microLocationGroups.flatMap((zone) => zone.locations.map((location) => ({ to: `/locations/${location.slug}`, label: location.name })));

  const close = () => setMobileOpen(false);
  const topLinks = [
    { to: "/lens-options", label: "Lens options" },
    { to: "/cataract-technologies", label: "Technologies" },
    { to: "/cashless-mediclaim", label: "Insurance" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90">
      <div className="border-b border-border/70 bg-primary text-primary-foreground">
        <div className="mx-auto flex min-h-8 max-w-7xl items-center justify-between gap-4 px-4 py-1 text-xs sm:px-6">
          <p className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-accent-on-dark" />Cataract information for patients and families</p>
          <Link to="/forum" className="hidden font-semibold text-primary-foreground hover:text-accent-on-dark sm:inline">Ask the patient forum</Link>
        </div>
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center" aria-label="CataractRx home">
          <img src={logoAsset.url} alt="CataractRx — upgrade to premium cataract lens" className="h-[42px] w-auto sm:h-[60px]" />
        </Link>

        <nav className="hidden items-center gap-1 uppercase tracking-wide lg:flex" aria-label="Main navigation">
          <Button variant="ghost" size="sm" asChild className={pathname === "/" ? "bg-secondary text-primary" : ""}>
            <Link to="/">Home</Link>
          </Button>
          <DesktopMenu label="About cataract" links={[...cataractLinks]} />
          {topLinks.map((item) => (
            <Button key={item.to} variant="ghost" size="sm" asChild className={pathname === item.to ? "bg-secondary text-primary" : ""}>
              <Link to={item.to}>{item.label}</Link>
            </Button>
          ))}
          {FIND_CARE_ENABLED && (
            <Button variant="ghost" size="sm" asChild className={pathname === "/find-care" ? "bg-secondary text-primary" : ""}>
              <Link to="/find-care">Find care</Link>
            </Button>
          )}

          <DesktopMenu label="Local areas" links={locationLinks} wide />
          <DesktopMenu label="Forum" links={[...forumLinks]} alignEnd />
        </nav>

        <Button variant="outline" size="icon" className="lg:hidden" onClick={() => setMobileOpen((value) => !value)} aria-label={mobileOpen ? "Close menu" : "Open menu"}>
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {mobileOpen && (
        <nav className="max-h-[calc(100vh-6rem)] overflow-y-auto border-t border-border bg-card px-4 py-5 lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto grid max-w-7xl gap-6">
            <div>
              <p className="mb-2 text-xs font-bold uppercase text-primary">Learn about cataract</p>
              <div className="grid grid-cols-2 gap-1">
                {cataractLinks.map((item) => <Link key={item.to} to={item.to} onClick={close} className="px-3 py-2 text-sm text-foreground hover:bg-secondary">{item.label}</Link>)}
              </div>
            </div>
            <div className="grid gap-1">
              {[{ to: "/", label: "Home" }, ...topLinks, { to: "/find-care", label: "Find care" }, { to: "/forum", label: "Patient forum" }].filter((item) => FIND_CARE_ENABLED || item.to !== "/find-care").map((item) => <Link key={item.to} to={item.to} onClick={close} className="border-l-2 border-primary px-3 py-2.5 text-sm font-semibold uppercase tracking-wide text-foreground hover:bg-secondary">{item.label}</Link>)}
            </div>
            <div>
              <p className="mb-2 text-xs font-bold uppercase text-primary">Forum</p>
              <div className="grid gap-1">
                {forumLinks.map((item) => <Link key={item.to} to={item.to} onClick={close} className="px-3 py-2 text-sm text-foreground hover:bg-secondary">{item.label}</Link>)}
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs font-bold uppercase text-primary">{EYE_CENTRES_ENABLED ? "Centres and cities" : "Cities"}</p>
              <div className="grid grid-cols-2 gap-1">
                {[...centreLinks, ...cityLinks].map((item) => <Link key={`${item.to}-${item.label}`} to={item.to} onClick={close} className="px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground">{item.label}</Link>)}
              </div>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}