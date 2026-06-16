import { useState, type ElementType, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Activity, BookOpen, Building2, ChevronDown, CircleHelp, Eye, Glasses, MapPin, Menu, Microscope, ScanEye, Stethoscope, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cityList } from "@/lib/cities";
import { centreList } from "@/lib/centres";
import { microLocationGroups } from "@/lib/micro-locations";

const cataractItems = [
  { to: "/about-cataract", label: "Cataract Overview", icon: BookOpen },
  { to: "/about-cataract/symptoms", label: "Signs & Symptoms", icon: ScanEye },
  { to: "/about-cataract/causes-risk-factors", label: "Causes & Risk Factors", icon: Activity },
  { to: "/about-cataract/diagnosis", label: "Diagnosis & Tests", icon: CircleHelp },
  { to: "/about-cataract/treatment", label: "Treatment & Surgery", icon: Stethoscope },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const currentPath = useRouterState({ select: (state) => state.location.pathname });
  const isActive = (path: string) => currentPath === path;

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground"><Eye className="h-5 w-5" /></div>
          <div>
            <p className="text-sm font-semibold leading-tight text-foreground">Cataract Upgrade</p>
            <p className="text-[11px] leading-tight text-muted-foreground">Treating Cataract with Premium Benefits</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/" active={isActive("/")}>Home</NavLink>
          <Dropdown label="About Cataract" items={cataractItems} />
          <NavLink to="/lens-options" active={isActive("/lens-options")}>Lens Options</NavLink>
          <NavLink to="/cataract-technologies" active={isActive("/cataract-technologies")}>Technologies</NavLink>
          <Dropdown label="Centres" items={centreList.map((centre) => ({ to: "/centres/$slug", params: { slug: centre.slug }, label: centre.name, icon: Building2 }))} />
          <CitiesDropdown />
          <NavLink to="/forum" active={currentPath.startsWith("/forum")}>Forum</NavLink>
        </nav>

        <Button variant="ghost" size="icon" onClick={() => setOpen((value) => !value)} className="md:hidden" aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      {open && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-border/60 bg-background md:hidden">
          <nav className="mx-auto max-w-7xl space-y-1 px-4 py-3 sm:px-6">
            <MobileLink to="/" active={isActive("/")} onClick={() => setOpen(false)}>Home</MobileLink>
            <MenuHeading>About Cataract</MenuHeading>
            {cataractItems.map((item) => (
              <MobileLink key={item.to} to={item.to} active={isActive(item.to)} onClick={() => setOpen(false)}>
                <item.icon className="h-4 w-4 text-muted-foreground" />{item.label}
              </MobileLink>
            ))}
            <MobileLink to="/lens-options" active={isActive("/lens-options")} onClick={() => setOpen(false)}><Glasses className="h-4 w-4 text-muted-foreground" />Lens Options</MobileLink>
            <MobileLink to="/cataract-technologies" active={isActive("/cataract-technologies")} onClick={() => setOpen(false)}><Microscope className="h-4 w-4 text-muted-foreground" />Technologies</MobileLink>
            <MobileLink to="/forum" active={currentPath.startsWith("/forum")} onClick={() => setOpen(false)}><Eye className="h-4 w-4 text-muted-foreground" />Patient Forum</MobileLink>
            <MenuHeading>Centres</MenuHeading>
            {centreList.map((centre) => (
              <MobileLink key={centre.slug} to="/centres/$slug" params={{ slug: centre.slug }} active={isActive(`/centres/${centre.slug}`)} onClick={() => setOpen(false)}><Building2 className="h-4 w-4 text-muted-foreground" />{centre.name}</MobileLink>
            ))}
            <MenuHeading>Cities</MenuHeading>
            {cityList.map((city) => (
              <MobileLink key={city.slug} to="/$city" params={{ city: city.slug }} active={isActive(`/${city.slug}`)} onClick={() => setOpen(false)}><MapPin className="h-4 w-4 text-muted-foreground" />{city.name}</MobileLink>
            ))}
            <MenuHeading>Delhi locations</MenuHeading>
            {microLocationGroups.flatMap((group) => group.locations).map((location) => (
              <MobileLink key={location.slug} to="/locations/$location" params={{ location: location.slug }} active={isActive(`/locations/${location.slug}`)} onClick={() => setOpen(false)}><MapPin className="h-4 w-4 text-muted-foreground" />{location.name}</MobileLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function MenuHeading({ children }: { children: ReactNode }) {
  return <p className="px-3 pt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{children}</p>;
}

function NavLink({ to, active, children }: { to: string; active: boolean; children: ReactNode }) {
  return <Link to={to} className={`rounded-lg px-3 py-2 text-sm font-medium transition ${active ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`}>{children}</Link>;
}

type MenuItem = { to: string; params?: Record<string, string>; label: string; icon: ElementType };

function Dropdown({ label, items }: { label: string; items: MenuItem[] }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      <Button variant="ghost" onClick={() => setShow((value) => !value)} className="gap-1 text-muted-foreground hover:text-foreground">
        {label}<ChevronDown className={`transition-transform ${show ? "rotate-180" : ""}`} />
      </Button>
      {show && (
        <div className="absolute right-0 top-full z-50 mt-1 w-60 rounded-xl border border-border bg-card p-1.5 shadow-[var(--shadow-elevated)]">
          {items.map((item) => (
            <Link key={item.label} to={item.to} params={item.params} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground transition hover:bg-secondary">
              <item.icon className="h-4 w-4 shrink-0 text-muted-foreground" />{item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function CitiesDropdown() {
  const [show, setShow] = useState(false);
  return (
    <div className="relative" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      <Button variant="ghost" onClick={() => setShow((value) => !value)} className="gap-1 text-muted-foreground hover:text-foreground">
        Cities<ChevronDown className={`transition-transform ${show ? "rotate-180" : ""}`} />
      </Button>
      {show && (
        <div className="fixed left-1/2 top-[64px] z-50 w-[min(1100px,calc(100vw-2rem))] -translate-x-1/2 rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-elevated)]">
          <div className="grid gap-x-8 gap-y-7 lg:grid-cols-3">
            {microLocationGroups.map((group) => (
              <div key={group.zone}>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">{group.zone}</p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {group.locations.map((location) => (
                    <Link key={location.slug} to="/locations/$location" params={{ location: location.slug }} className="text-sm text-muted-foreground transition hover:text-foreground">
                      {location.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">NCR</p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                {cityList.filter((city) => city.slug !== "delhi").map((city) => (
                  <Link key={city.slug} to="/$city" params={{ city: city.slug }} className="text-sm text-muted-foreground transition hover:text-foreground">{city.name}</Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MobileLink({ to, params, active, children, onClick }: { to: string; params?: Record<string, string>; active: boolean; children: ReactNode; onClick: () => void }) {
  return <Link to={to} params={params} onClick={onClick} className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition ${active ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`}>{children}</Link>;
}
