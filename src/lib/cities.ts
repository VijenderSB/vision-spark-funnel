import { centreList, type Centre } from "@/lib/centres";
import { nationalCities } from "@/lib/national-cities";

export type City = {
  slug: string;
  name: string;
  state: string;
  tagline: string;
  intro: string;
  centreSlugs: string[];
  seoTitle?: string;
  established?: boolean;
};

export const regionalCities: Record<string, City> = Object.fromEntries([
  ["delhi", "Delhi", "NCT of Delhi", ["healing-touch", "khanna"]],
  ["noida", "Noida", "Uttar Pradesh", ["tewari"]],
  ["gurugram", "Gurugram", "Haryana", []],
  ["ghaziabad", "Ghaziabad", "Uttar Pradesh", ["tewari"]],
  ["faridabad", "Faridabad", "Haryana", []],
  ["greater-noida", "Greater Noida", "Uttar Pradesh", []],
].map(([slug, name, state, centreSlugs]) => [slug, {
  slug, name, state, centreSlugs, tagline: `Cataract treatment information for ${name}`,
  intro: `Learn about cataract assessment, lens choices, procedure risks and insurance checks in ${name}. Confirm services, charges and current empanelment directly with your chosen provider. Directory inclusion is not an endorsement.`,
}])) as Record<string, City>;

export const cities: Record<string, City> = {
  ...nationalCities,
  ...regionalCities,
};

export function getCityCentres(city: City): Centre[] {
  return city.centreSlugs
    .map((s) => centreList.find((c) => c.slug === s))
    .filter((c): c is Centre => Boolean(c));
}

export const cityList = Object.values(cities);
export const regionalCityList = Object.values(regionalCities);
