import { centreList } from "@/lib/centres";
import { iolManufacturers } from "@/lib/iol-catalogue";
import { getCityLocality, microLocationGroups } from "@/lib/micro-locations";
import { cityList } from "@/lib/cities";

export type ScopeType = "iol_brand" | "iol_manufacturer" | "centre" | "location" | "general";

export type ForumScope = {
  scopeType: ScopeType;
  scopeSlug: string;
  title: string;
  contextLabel: string;
};

const GENERAL: ForumScope = {
  scopeType: "general",
  scopeSlug: "all",
  title: "General cataract & IOL discussion",
  contextLabel: "General",
};

export function scopeFromPath(pathname: string): ForumScope {
  const parts = pathname.replace(/^\/+|\/+$/g, "").split("/");
  const [first, second] = parts;

  if (first === "iol-brands" && second) {
    for (const m of iolManufacturers) {
      const b = m.brands.find((x) => x.slug === second);
      if (b) return { scopeType: "iol_brand", scopeSlug: b.slug, title: `${b.name} — patient discussion`, contextLabel: b.name };
    }
  }
  if (first === "iol-manufacturers" && second) {
    const m = iolManufacturers.find((x) => x.slug === second);
    if (m) return { scopeType: "iol_manufacturer", scopeSlug: m.slug, title: `${m.name} IOLs — patient discussion`, contextLabel: m.name };
  }
  if (first === "centres" && second) {
    const c = centreList.find((x) => x.slug === second);
    if (c) return { scopeType: "centre", scopeSlug: c.slug, title: `${c.name} — patient discussion`, contextLabel: c.name };
  }
  if (first && second && parts.length === 2 && getCityLocality(first, second)) {
    const loc = getCityLocality(first, second)!;
    if (loc) return { scopeType: "location", scopeSlug: `area-${loc.slug}`, title: `Cataract surgery in ${loc.name} — patient discussion`, contextLabel: loc.name };
  }
  if (first && parts.length === 1) {
    const city = cityList.find((c) => c.slug === first);
    if (city) return { scopeType: "location", scopeSlug: `city-${city.slug}`, title: `Cataract surgery in ${city.name} — patient discussion`, contextLabel: city.name };
  }
  return GENERAL;
}

export function scopeFromParams(scopeType: string, scopeSlug: string): ForumScope | null {
  if (scopeType === "general") return GENERAL;
  if (scopeType === "iol_brand") {
    for (const m of iolManufacturers) {
      const b = m.brands.find((x) => x.slug === scopeSlug);
      if (b) return { scopeType: "iol_brand", scopeSlug: b.slug, title: `${b.name} — patient discussion`, contextLabel: b.name };
    }
  }
  if (scopeType === "iol_manufacturer") {
    const m = iolManufacturers.find((x) => x.slug === scopeSlug);
    if (m) return { scopeType: "iol_manufacturer", scopeSlug: m.slug, title: `${m.name} IOLs — patient discussion`, contextLabel: m.name };
  }
  if (scopeType === "centre") {
    const c = centreList.find((x) => x.slug === scopeSlug);
    if (c) return { scopeType: "centre", scopeSlug: c.slug, title: `${c.name} — patient discussion`, contextLabel: c.name };
  }
  if (scopeType === "location") {
    if (scopeSlug.startsWith("area-")) {
      const s = scopeSlug.slice(5);
      const loc = microLocationGroups.flatMap((g) => g.locations).find((l) => l.slug === s);
      if (loc) return { scopeType: "location", scopeSlug, title: `Cataract surgery in ${loc.name} — patient discussion`, contextLabel: loc.name };
    }
    if (scopeSlug.startsWith("city-")) {
      const s = scopeSlug.slice(5);
      const city = cityList.find((c) => c.slug === s);
      if (city) return { scopeType: "location", scopeSlug, title: `Cataract surgery in ${city.name} — patient discussion`, contextLabel: city.name };
    }
  }
  return null;
}

export const scopeLabels: Record<ScopeType, string> = {
  iol_brand: "IOL brand",
  iol_manufacturer: "IOL manufacturer",
  centre: "Centre",
  location: "Location",
  general: "General",
};
