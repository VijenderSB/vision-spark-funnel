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

export const regionalCities: Record<string, City> = {
  delhi: {
    slug: "delhi",
    name: "Delhi",
    state: "NCT of Delhi",
    tagline: "Advanced cataract & premium lens surgery in Delhi",
    intro:
      "Choose from our network of trusted partner eye hospitals across Delhi — offering FREE cataract evaluation, robotic laser surgery and premium IOL upgrades for eligible patients. Insurance, CGHS, ECHS, DGEHS, PSU & corporate panels supported.",
    centreSlugs: ["healing-touch", "khanna"],
  },
  noida: {
    slug: "noida",
    name: "Noida",
    state: "Uttar Pradesh",
    tagline: "Premium cataract care in Noida",
    intro:
      "Get world-class cataract and refractive surgery in Noida from our partnered centres — with FREE evaluation, premium lens options and full insurance & panel assistance.",
    centreSlugs: ["tewari"],
  },
  gurugram: {
    slug: "gurugram",
    name: "Gurugram",
    state: "Haryana",
    tagline: "Cataract surgery network expanding in Gurugram",
    intro:
      "We are partnering with leading eye surgeons in Gurugram to bring you advanced robotic cataract surgery, premium IOL upgrades and full panel assistance. Register your interest below and our care team will guide you to the right centre.",
    centreSlugs: [],
  },
  ghaziabad: {
    slug: "ghaziabad",
    name: "Ghaziabad",
    state: "Uttar Pradesh",
    tagline: "Trusted cataract care in Ghaziabad",
    intro:
      "Visit our partnered eye centres in Ghaziabad for FREE cataract evaluation, premium IOL options and personalised surgical care — backed by decades of clinical experience.",
    centreSlugs: ["tewari"],
  },
  faridabad: {
    slug: "faridabad",
    name: "Faridabad",
    state: "Haryana",
    tagline: "Cataract surgery network expanding in Faridabad",
    intro:
      "We are onboarding leading eye surgeons in Faridabad. Register your interest and our care coordinator will help you book a FREE evaluation at the nearest partnered centre.",
    centreSlugs: [],
  },
  "greater-noida": {
    slug: "greater-noida",
    name: "Greater Noida",
    state: "Uttar Pradesh",
    tagline: "Cataract surgery network expanding in Greater Noida",
    intro:
      "We are partnering with top eye specialists in Greater Noida. Share your details below and our team will coordinate a FREE cataract evaluation for you at the nearest centre.",
    centreSlugs: [],
  },
};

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
