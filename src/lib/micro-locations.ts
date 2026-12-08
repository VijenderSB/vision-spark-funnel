export type MicroLocation = {
  slug: string;
  name: string;
  zone: string;
  city: string;
  /** City page the locality belongs to; its address is /<citySlug>/<slug>. */
  citySlug: string;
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
    citySlug: "delhi",
    state: "NCT of Delhi",
    nearbyCentreSlugs: nearbyCentres(zone, name),
  })),
}));

export const microLocationList = microLocationGroups.flatMap((group) => group.locations);

export const microLocations = Object.fromEntries(
  microLocationList.map((location) => [location.slug, location]),
) as Record<string, MicroLocation>;
export type LocalityGroup = { zone: string; locations: MicroLocation[] };

// Cities beyond Delhi (NCR and metros): well-known residential and commercial areas, grouped by zone.
// Each city slug must match an existing city page (src/lib/cities.ts).
const cityLocalityGroups: Record<string, { city: string; state: string; zones: Record<string, string[]> }> = {
  noida: {
    city: "Noida",
    state: "Uttar Pradesh",
    zones: {
      "Central Noida": ["Sector 15", "Sector 16", "Sector 18", "Sector 26", "Sector 27", "Sector 37", "Sector 41", "Sector 50", "Sector 51"],
      "Sector 62 & around": ["Sector 61", "Sector 62", "Sector 71", "Sector 76", "Sector 78", "Sector 120", "Sector 121"],
      "Noida Expressway": ["Sector 93", "Sector 104", "Sector 128", "Sector 137", "Sector 143", "Sector 150"],
    },
  },
  "greater-noida": {
    city: "Greater Noida",
    state: "Uttar Pradesh",
    zones: {
      "Greater Noida": ["Alpha 1", "Alpha 2", "Beta 1", "Gamma 1", "Delta 1", "Knowledge Park", "Pari Chowk", "Omicron 1"],
      "Greater Noida West": ["Gaur City", "Techzone 4", "Bisrakh"],
    },
  },
  gurugram: {
    city: "Gurugram",
    state: "Haryana",
    zones: {
      "Old Gurugram": ["Sadar Bazar", "Civil Lines", "Sector 14", "Sector 15", "Sector 23", "Palam Vihar"],
      "DLF & Golf Course Road": ["DLF Phase 1", "DLF Phase 2", "DLF Phase 3", "DLF Phase 4", "DLF Phase 5", "MG Road", "Golf Course Road", "Sushant Lok", "Sector 56"],
      "Sohna Road & New Gurugram": ["Sohna Road", "South City", "Nirvana Country", "Golf Course Extension Road", "Dwarka Expressway", "Manesar"],
    },
  },
  ghaziabad: {
    city: "Ghaziabad",
    state: "Uttar Pradesh",
    zones: {
      "Trans-Hindon": ["Indirapuram", "Vaishali", "Kaushambi", "Vasundhara", "Sahibabad", "Shalimar Garden", "Mohan Nagar"],
      "Ghaziabad city": ["Raj Nagar", "Raj Nagar Extension", "Kavi Nagar", "Govindpuram", "Nehru Nagar", "Crossings Republik"],
    },
  },
  faridabad: {
    city: "Faridabad",
    state: "Haryana",
    zones: {
      "Central Faridabad": ["NIT", "Old Faridabad", "Sector 15", "Sector 16", "Sector 21", "Sector 28", "Sector 37", "Surajkund"],
      "Ballabgarh & Greater Faridabad": ["Ballabgarh", "Greater Faridabad"],
    },
  },
  mumbai: {
    city: "Mumbai",
    state: "Maharashtra",
    zones: {
      "South Mumbai": ["Colaba", "Fort", "Marine Lines", "Girgaon", "Grant Road", "Malabar Hill", "Tardeo", "Byculla", "Mahalaxmi", "Worli", "Lower Parel"],
      "Central Mumbai": ["Dadar", "Matunga", "Sion", "Parel", "Wadala", "Prabhadevi", "Mahim"],
      "Western Suburbs": ["Bandra", "Khar", "Santacruz", "Vile Parle", "Andheri", "Jogeshwari", "Goregaon", "Malad", "Kandivali", "Borivali", "Dahisar"],
      "Eastern Suburbs": ["Kurla", "Chembur", "Ghatkopar", "Vikhroli", "Powai", "Kanjurmarg", "Bhandup", "Mulund"],
    },
  },
  thane: {
    city: "Thane",
    state: "Maharashtra",
    zones: {
      "Thane West": ["Naupada", "Panchpakhadi", "Vartak Nagar", "Majiwada", "Ghodbunder Road", "Hiranandani Estate", "Manpada", "Kolshet"],
      "Thane East & nearby": ["Kopri", "Kalwa", "Mumbra"],
    },
  },
  "navi-mumbai": {
    city: "Navi Mumbai",
    state: "Maharashtra",
    zones: {
      "North Navi Mumbai": ["Airoli", "Ghansoli", "Kopar Khairane", "Turbhe", "Vashi", "Sanpada"],
      "South Navi Mumbai": ["Nerul", "Seawoods", "CBD Belapur", "Kharghar", "Kamothe", "Kalamboli"],
    },
  },
  bengaluru: {
    city: "Bengaluru",
    state: "Karnataka",
    zones: {
      "Central Bengaluru": ["MG Road", "Shivajinagar", "Richmond Town", "Seshadripuram", "Basavanagudi"],
      "South Bengaluru": ["Jayanagar", "JP Nagar", "BTM Layout", "Banashankari", "Koramangala", "HSR Layout", "Bannerghatta Road", "Electronic City"],
      "East Bengaluru": ["Indiranagar", "Frazer Town", "CV Raman Nagar", "KR Puram", "Marathahalli", "Whitefield", "Bellandur", "Sarjapur Road"],
      "North Bengaluru": ["Hebbal", "RT Nagar", "Sahakar Nagar", "Yelahanka", "Hennur", "Jalahalli"],
      "West Bengaluru": ["Malleshwaram", "Rajajinagar", "Basaveshwaranagar", "Vijayanagar", "Yeshwanthpur", "Kengeri"],
    },
  },
  chennai: {
    city: "Chennai",
    state: "Tamil Nadu",
    zones: {
      "Central Chennai": ["T Nagar", "Egmore", "Nungambakkam", "Mylapore", "Kilpauk", "Royapettah", "Teynampet", "Alwarpet"],
      "North Chennai": ["Anna Nagar", "Perambur", "Kolathur", "Villivakkam", "Tondiarpet"],
      "South Chennai": ["Adyar", "Besant Nagar", "Thiruvanmiyur", "Guindy", "Saidapet", "Velachery", "Medavakkam", "Chromepet", "Tambaram"],
      "OMR & ECR": ["Perungudi", "Thoraipakkam", "Sholinganallur", "Navalur", "Neelankarai"],
      "West Chennai": ["Vadapalani", "Ashok Nagar", "KK Nagar", "Koyambedu", "Valasaravakkam", "Porur"],
    },
  },
  hyderabad: {
    city: "Hyderabad",
    state: "Telangana",
    zones: {
      "Central Hyderabad": ["Abids", "Nampally", "Himayatnagar", "Lakdikapul", "Khairatabad", "Somajiguda", "Ameerpet", "Begumpet"],
      "West Hyderabad": ["Banjara Hills", "Jubilee Hills", "Madhapur", "HITEC City", "Gachibowli", "Kondapur", "Manikonda", "Kukatpally", "Miyapur"],
      "Secunderabad & North": ["Secunderabad", "Marredpally", "Tarnaka", "Bowenpally", "Alwal", "Malkajgiri"],
      "East Hyderabad": ["Uppal", "Habsiguda", "Nagole", "LB Nagar", "Dilsukhnagar"],
      "Old City & South-West": ["Charminar", "Mehdipatnam", "Tolichowki", "Attapur"],
    },
  },
  kolkata: {
    city: "Kolkata",
    state: "West Bengal",
    zones: {
      "Central Kolkata": ["Park Street", "Esplanade", "Bowbazar", "Sealdah", "Entally", "Burrabazar"],
      "North Kolkata": ["Shyambazar", "Baghbazar", "Belgachia", "Ultadanga", "Dum Dum", "Baranagar"],
      "South Kolkata": ["Bhowanipore", "Alipore", "Kalighat", "Ballygunge", "Gariahat", "Tollygunge", "Jadavpur", "Behala", "Garia"],
      "Salt Lake & East": ["Salt Lake", "Lake Town", "New Town", "Rajarhat", "Kasba"],
    },
  },
  pune: {
    city: "Pune",
    state: "Maharashtra",
    zones: {
      "Central Pune": ["Shivajinagar", "Deccan", "Sadashiv Peth", "Swargate", "Camp", "Koregaon Park"],
      "West Pune": ["Kothrud", "Karve Nagar", "Warje", "Bavdhan", "Pashan", "Aundh", "Baner", "Wakad", "Hinjewadi"],
      "East Pune": ["Viman Nagar", "Kalyani Nagar", "Kharadi", "Wagholi", "Hadapsar", "Magarpatta", "Wanowrie"],
      "South Pune": ["Katraj", "Bibwewadi", "Kondhwa", "Dhankawadi", "Sinhagad Road"],
      "Pimpri-Chinchwad": ["Pimpri", "Chinchwad", "Akurdi", "Nigdi", "Pimple Saudagar"],
    },
  },
  ahmedabad: {
    city: "Ahmedabad",
    state: "Gujarat",
    zones: {
      "Old City": ["Lal Darwaja", "Kalupur", "Raipur", "Khadia"],
      "West Ahmedabad": ["Navrangpura", "Ellisbridge", "Paldi", "Vasna", "Satellite", "Vastrapur", "Bodakdev", "Prahlad Nagar", "Thaltej", "SG Highway", "Bopal"],
      "North Ahmedabad": ["Naranpura", "Ranip", "Sabarmati", "Motera", "Chandkheda", "Gota"],
      "East Ahmedabad": ["Maninagar", "Isanpur", "Vastral", "Nikol", "Naroda", "Bapunagar", "Odhav"],
    },
  },
};

const cityLocalities = Object.fromEntries(
  Object.entries(cityLocalityGroups).map(([citySlug, { city, state, zones }]) => [
    citySlug,
    Object.entries(zones).map(([zone, names]): LocalityGroup => ({
      zone,
      locations: names.map((name): MicroLocation => ({ slug: slugify(name), name, zone, city, citySlug, state, nearbyCentreSlugs: [] })),
    })),
  ]),
) as Record<string, LocalityGroup[]>;

/** Localities per city page. Add a city here (with its zones) to give it /<city>/<area> pages. */
export const localitiesByCity: Record<string, LocalityGroup[]> = {
  delhi: microLocationGroups,
  ...cityLocalities,
};

/** Every locality page across all cities (for the sitemap). */
export const allLocalities = Object.values(localitiesByCity).flatMap((groups) => groups.flatMap((group) => group.locations));

export function getCityLocalities(citySlug: string): LocalityGroup[] {
  return localitiesByCity[citySlug] ?? [];
}

export function getCityLocality(citySlug: string, slug: string): MicroLocation | undefined {
  return getCityLocalities(citySlug).flatMap((group) => group.locations).find((location) => location.slug === slug);
}

export const localityPath = (location: MicroLocation) => `/${location.citySlug}/${location.slug}`;
