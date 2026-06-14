export type MicroLocation = {
  slug: string;
  name: string;
  zone: string;
  city: string;
  state: string;
  nearbyCentreSlugs: string[];
};

const locationGroups: Record<string, string[]> = {
  "Central Delhi": [
    "Connaught Place", "Karol Bagh", "Paharganj", "Daryaganj", "ITO",
    "Patel Nagar", "Rajendra Place", "Civil Lines",
  ],
  "South Delhi": [
    "Lajpat Nagar", "Defence Colony", "Greater Kailash", "Hauz Khas",
    "Vasant Kunj", "Saket", "Malviya Nagar", "Green Park", "Nehru Place",
    "Kalkaji", "CR Park", "New Friends Colony", "East of Kailash",
    "Chanakyapuri", "Sarojini Nagar", "Safdarjung Enclave", "Jor Bagh",
    "Moti Bagh", "Panchsheel Park", "Mehrauli",
  ],
  "North Delhi": [
    "Rohini", "Pitampura", "Model Town", "Kamla Nagar", "Ashok Vihar",
    "Shalimar Bagh", "GTB Nagar", "Mukherjee Nagar", "Kingsway Camp", "Burari",
  ],
  "West Delhi": [
    "Janakpuri", "Dwarka", "Vikaspuri", "Tilak Nagar", "Rajouri Garden",
    "Punjabi Bagh", "Paschim Vihar",
  ],
  "East Delhi": [
    "Mayur Vihar", "Preet Vihar", "Laxmi Nagar", "Patparganj", "Shahdara",
    "Anand Vihar", "Vivek Vihar",
  ],
};

const slugify = (name: string) =>
  name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function nearbyCentres(zone: string, name: string) {
  if (name === "Model Town" || zone === "North Delhi") return ["khanna"];
  if (zone === "West Delhi") return ["healing-touch"];
  if (zone === "East Delhi") return ["tewari"];
  return ["khanna", "healing-touch"];
}

export const microLocationGroups = Object.entries(locationGroups).map(([zone, names]) => ({
  zone,
  locations: names.map((name): MicroLocation => ({
    slug: slugify(name),
    name,
    zone,
    city: "Delhi",
    state: "NCT of Delhi",
    nearbyCentreSlugs: nearbyCentres(zone, name),
  })),
}));

export const microLocationList = microLocationGroups.flatMap((group) => group.locations);

export const microLocations = Object.fromEntries(
  microLocationList.map((location) => [location.slug, location]),
) as Record<string, MicroLocation>;