import { createNationalCity, type NationalCitySeed } from "@/lib/national-cities";
import type { City } from "@/lib/cities";

// Additional important Indian cities (state capitals and major urban centres) that had no page yet.
const importantCitySeeds: NationalCitySeed[] = [
  { slug: "thiruvananthapuram", name: "Thiruvananthapuram", state: "Kerala" },
  { slug: "thane", name: "Thane", state: "Maharashtra" },
  { slug: "navi-mumbai", name: "Navi Mumbai", state: "Maharashtra" },
  { slug: "gandhinagar", name: "Gandhinagar", state: "Gujarat" },
  { slug: "udaipur", name: "Udaipur", state: "Rajasthan" },
  { slug: "mohali", name: "Mohali", state: "Punjab" },
  { slug: "shimla", name: "Shimla", state: "Himachal Pradesh" },
  { slug: "haridwar", name: "Haridwar", state: "Uttarakhand" },
  { slug: "panaji", name: "Panaji", state: "Goa" },
  { slug: "imphal", name: "Imphal", state: "Manipur" },
  { slug: "shillong", name: "Shillong", state: "Meghalaya" },
  { slug: "agartala", name: "Agartala", state: "Tripura" },
  { slug: "aizawl", name: "Aizawl", state: "Mizoram" },
  { slug: "kohima", name: "Kohima", state: "Nagaland" },
  { slug: "itanagar", name: "Itanagar", state: "Arunachal Pradesh" },
  { slug: "gangtok", name: "Gangtok", state: "Sikkim" },
  { slug: "port-blair", name: "Port Blair", state: "Andaman and Nicobar Islands" },
  { slug: "tirupati", name: "Tirupati", state: "Andhra Pradesh" },
  { slug: "bilaspur", name: "Bilaspur", state: "Chhattisgarh" },
  { slug: "gaya", name: "Gaya", state: "Bihar" },
];

export const importantCities: Record<string, City> = Object.fromEntries(
  importantCitySeeds.map((seed) => [seed.slug, createNationalCity(seed)]),
);
