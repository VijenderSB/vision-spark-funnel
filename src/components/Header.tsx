@@
-import { Eye, ChevronDown, MapPin, Building2, Menu, X, ShieldCheck, Glasses, Microscope } from "lucide-react";
+import { Eye, ChevronDown, MapPin, Building2, Menu, X, BookOpen, Glasses, Microscope, ScanEye, Activity, CircleHelp, Stethoscope } from "lucide-react";
@@
           <NavLink to="/" active={isActive("/")}>
             Home
           </NavLink>
 
+          <Dropdown
+            label="About Cataract"
+            items={[
+              { to: "/about-cataract", label: "Cataract Overview", icon: BookOpen },
+              { to: "/about-cataract/symptoms", label: "Signs & Symptoms", icon: ScanEye },
+              { to: "/about-cataract/causes-risk-factors", label: "Causes & Risk Factors", icon: Activity },
+              { to: "/about-cataract/diagnosis", label: "Diagnosis & Tests", icon: CircleHelp },
+              { to: "/about-cataract/treatment", label: "Treatment & Surgery", icon: Stethoscope },
+            ]}
+          />
+
+          <NavLink to="/lens-options" active={isActive("/lens-options")}>
+            Lens Options
+          </NavLink>
+
+          <NavLink to="/cataract-technologies" active={isActive("/cataract-technologies")}>
+            Technologies
+          </NavLink>
+
           <Dropdown
-            label="Cities"
-            items={cityList.map((c) => ({
-              to: "/$city",
-              params: { city: c.slug },
-              label: c.name,
-              icon: MapPin,
-            }))}
-          />
-
-          <Dropdown
             label="Centres"
             items={centreList.map((c) => ({
               to: "/centres/$slug",
@@
             }))}
           />
 
-          <NavLink to="/cashless-mediclaim" active={isActive("/cashless-mediclaim")}>
-            Cashless Mediclaim
-          </NavLink>
-
-          <NavLink to="/lens-options" active={isActive("/lens-options")}>
-            Lens Options
-          </NavLink>
-
-          <NavLink to="/cataract-technologies" active={isActive("/cataract-technologies")}>
-            Technology
-          </NavLink>
+          <Dropdown
+            label="Cities"
+            items={cityList.map((c) => ({
+              to: "/$city",
+              params: { city: c.slug },
+              label: c.name,
+              icon: MapPin,
+            }))}
+          />
@@
             <MobileLink to="/" active={isActive("/")} onClick={() => setOpen(false)}>
               Home
             </MobileLink>
 
+            <p className="px-3 pt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
+              About Cataract
+            </p>
+            {[
+              { to: "/about-cataract", label: "Cataract Overview", icon: BookOpen },
+              { to: "/about-cataract/symptoms", label: "Signs & Symptoms", icon: ScanEye },
+              { to: "/about-cataract/causes-risk-factors", label: "Causes & Risk Factors", icon: Activity },
+              { to: "/about-cataract/diagnosis", label: "Diagnosis & Tests", icon: CircleHelp },
+              { to: "/about-cataract/treatment", label: "Treatment & Surgery", icon: Stethoscope },
+            ].map((item) => (
+              <MobileLink key={item.to} to={item.to} active={isActive(item.to)} onClick={() => setOpen(false)}>
+                <item.icon className="h-4 w-4 text-muted-foreground" />
+                {item.label}
+              </MobileLink>
+            ))}
+
+            <MobileLink to="/lens-options" active={isActive("/lens-options")} onClick={() => setOpen(false)}>
+              <Glasses className="h-4 w-4 text-muted-foreground" />
+              Lens Options
+            </MobileLink>
+
+            <MobileLink to="/cataract-technologies" active={isActive("/cataract-technologies")} onClick={() => setOpen(false)}>
+              <Microscope className="h-4 w-4 text-muted-foreground" />
+              Technologies
+            </MobileLink>
+
-            <p className="px-3 pt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
-              Cities
-            </p>
-            {cityList.map((c) => (
-              <MobileLink
-                key={c.slug}
-                to="/$city"
-                params={{ city: c.slug }}
-                active={isActive(`/${c.slug}/`)}
-                onClick={() => setOpen(false)}
-              >
-                <MapPin className="h-4 w-4 text-muted-foreground" />
-                {c.name}
-              </MobileLink>
-            ))}
-
             <p className="px-3 pt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
               Centres
@@
               </MobileLink>
             ))}
 
-            <MobileLink
-              to="/cashless-mediclaim"
-              active={isActive("/cashless-mediclaim")}
-              onClick={() => setOpen(false)}
-            >
-              <ShieldCheck className="h-4 w-4 text-muted-foreground" />
-              Cashless Mediclaim
-            </MobileLink>
-
-            <MobileLink
-              to="/lens-options"
-              active={isActive("/lens-options")}
-              onClick={() => setOpen(false)}
-            >
-              <Glasses className="h-4 w-4 text-muted-foreground" />
-              Lens Options
-            </MobileLink>
-
-            <MobileLink
-              to="/cataract-technologies"
-              active={isActive("/cataract-technologies")}
-              onClick={() => setOpen(false)}
-            >
-              <Microscope className="h-4 w-4 text-muted-foreground" />
-              Technology
-            </MobileLink>
+            <p className="px-3 pt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Cities</p>
+            {cityList.map((c) => (
+              <MobileLink key={c.slug} to="/$city" params={{ city: c.slug }} active={isActive(`/${c.slug}`)} onClick={() => setOpen(false)}>
+                <MapPin className="h-4 w-4 text-muted-foreground" />
+                {c.name}
+              </MobileLink>
+            ))}
@@
-  items,
+  items,
 }: {
   label: string;
-  items: { to: string; params: Record<string, string>; label: string; icon: React.ElementType }[];
+  items: { to: string; params?: Record<string, string>; label: string; icon: React.ElementType }[];
@@
               key={item.label}
               to={item.to}
               params={item.params}
import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Eye, ChevronDown, MapPin, Building2, Menu, X, ShieldCheck, Glasses, Microscope } from "lucide-react";
import { cityList } from "@/lib/cities";
import { centreList } from "@/lib/centres";

export function Header() {
  const [open, setOpen] = useState(false);
  const currentPath = useRouterState({ select: (s) => s.location.pathname });

  const isActive = (path: string) => currentPath === path;

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Eye className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold leading-tight text-foreground">Cataract Upgrade</p>
            <p className="text-[11px] leading-tight text-muted-foreground">
              Treating Cataract with Premium Benefits
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/" active={isActive("/")}>
            Home
          </NavLink>

          <Dropdown
            label="Cities"
            items={cityList.map((c) => ({
              to: "/$city",
              params: { city: c.slug },
              label: c.name,
              icon: MapPin,
            }))}
          />

          <Dropdown
            label="Centres"
            items={centreList.map((c) => ({
              to: "/centres/$slug",
              params: { slug: c.slug },
              label: c.name,
              icon: Building2,
            }))}
          />

          <NavLink to="/cashless-mediclaim" active={isActive("/cashless-mediclaim")}>
            Cashless Mediclaim
          </NavLink>

          <NavLink to="/lens-options" active={isActive("/lens-options")}>
            Lens Options
          </NavLink>

          <NavLink to="/cataract-technologies" active={isActive("/cataract-technologies")}>
            Technology
          </NavLink>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-foreground hover:bg-secondary md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {open && (
        <div className="border-t border-border/60 bg-background md:hidden">
          <div className="mx-auto max-w-7xl space-y-1 px-4 py-3 sm:px-6">
            <MobileLink to="/" active={isActive("/")} onClick={() => setOpen(false)}>
              Home
            </MobileLink>

            <p className="px-3 pt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Cities
            </p>
            {cityList.map((c) => (
              <MobileLink
                key={c.slug}
                to="/$city"
                params={{ city: c.slug }}
                active={isActive(`/${c.slug}/`)}
                onClick={() => setOpen(false)}
              >
                <MapPin className="h-4 w-4 text-muted-foreground" />
                {c.name}
              </MobileLink>
            ))}

            <p className="px-3 pt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Centres
            </p>
            {centreList.map((c) => (
              <MobileLink
                key={c.slug}
                to="/centres/$slug"
                params={{ slug: c.slug }}
                active={isActive(`/centres/${c.slug}/`)}
                onClick={() => setOpen(false)}
              >
                <Building2 className="h-4 w-4 text-muted-foreground" />
                {c.name}
              </MobileLink>
            ))}

            <MobileLink
              to="/cashless-mediclaim"
              active={isActive("/cashless-mediclaim")}
              onClick={() => setOpen(false)}
            >
              <ShieldCheck className="h-4 w-4 text-muted-foreground" />
              Cashless Mediclaim
            </MobileLink>

            <MobileLink
              to="/lens-options"
              active={isActive("/lens-options")}
              onClick={() => setOpen(false)}
            >
              <Glasses className="h-4 w-4 text-muted-foreground" />
              Lens Options
            </MobileLink>

            <MobileLink
              to="/cataract-technologies"
              active={isActive("/cataract-technologies")}
              onClick={() => setOpen(false)}
            >
              <Microscope className="h-4 w-4 text-muted-foreground" />
              Technology
            </MobileLink>
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({ to, active, children }: { to: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className={
        "rounded-lg px-3 py-2 text-sm font-medium transition " +
        (active
          ? "bg-secondary text-foreground"
          : "text-muted-foreground hover:bg-secondary hover:text-foreground")
      }
    >
      {children}
    </Link>
  );
}

function Dropdown({
  label,
  items,
}: {
  label: string;
  items: { to: string; params: Record<string, string>; label: string; icon: React.ElementType }[];
}) {
  const [show, setShow] = useState(false);
  const Icon = ChevronDown;

  return (
    <div
      className="relative"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      <button
        onClick={() => setShow(!show)}
        className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground"
      >
        {label}
        <Icon className={`h-4 w-4 transition-transform ${show ? "rotate-180" : ""}`} />
      </button>
      {show && (
        <div className="absolute right-0 top-full z-50 mt-1 w-56 rounded-xl border border-border bg-card p-1.5 shadow-[var(--shadow-elevated)]">
          {items.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              params={item.params}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground transition hover:bg-secondary"
            >
              <item.icon className="h-4 w-4 shrink-0 text-muted-foreground" />
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function MobileLink({
  to,
  params,
  active,
  children,
  onClick,
}: {
  to: string;
  params?: Record<string, string>;
  active: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      to={to}
      params={params}
      onClick={onClick}
      className={
        "flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition " +
        (active
          ? "bg-secondary text-foreground"
          : "text-muted-foreground hover:bg-secondary hover:text-foreground")
      }
    >
      {children}
    </Link>
  );
}
