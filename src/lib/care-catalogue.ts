import type { CareProvider, CareSource } from "./care-filter";

export const careReviewedAt = "18 October 2026";
const agarwalBranches: CareSource = { label: "Official hospital directory", url: "https://www.dragarwal.com/eye-hospitals/india/" };
const deepa: CareSource = { label: "Dr. Deepa Chitra official profile", url: "https://www.dragarwal.com/eye-doctors/dr-deepa-chitra/" };
const sonal: CareSource = { label: "Dr. Sonal Desai official profile", url: "https://www.dragarwal.com/eye-doctors/dr-sonal-desai/" };
const drinal: CareSource = { label: "Dr. Drinal R. Lisbo official profile", url: "https://www.dragarwal.com/eye-doctors/dr-drinal-r-lisbo/" };
const delhiDoctors: CareSource = { label: "Official Delhi cataract team", url: "https://www.dragarwal.com/eye-doctors/delhi/cataract-surgery/" };
const cfs: CareSource = { label: "Official Delhi centres and services", url: "https://www.centreforsight.net/eye-hospitals-india/delhi" };
const sankara: CareSource = { label: "Official cataract department", url: "https://www.sankaranethralaya.org/cataract.html" };
const narayana: CareSource = { label: "Official cataract services", url: "https://www.narayananethralaya.org/cataract-refractive-surgery/" };
const desai: CareSource = { label: "Official cataract services", url: "https://www.hvdeh.org/patient-care/cataract" };
const disha: CareSource = { label: "Official cataract services", url: "https://dishaeye.org/our-services/cataract/" };
const shroffDelhi: CareSource = { label: "Official cataract services", url: "https://www.shroffeyecentre.com/treatment/cataract-iol-surgery/" };

export const careProviders: CareProvider[] = [
  {
    id: "shroff-delhi", name: "Shroff Eye Centre", branch: "Kailash Colony & Connaught Place · confirm branch", city: "Delhi", kind: "Eye clinic",
    location: "Kailash Colony and Connaught Place, New Delhi — select the desired centre on the official contact page", source: { label: "Official centres and contact page", url: "https://www.shroffeyecentre.com/contact/" },
    technologies: [{ id: "phaco", scope: "provider", source: shroffDelhi }, { id: "mics", scope: "provider", source: shroffDelhi }, { id: "flacs", scope: "provider", source: shroffDelhi }], surgeons: [],
  },
  {
    id: "agarwal-ttk", name: "Dr Agarwal’s Eye Hospital", branch: "TTK Road · Alwarpet", city: "Chennai", kind: "Eye hospital",
    location: "No. 222, TTK Road, Alwarpet, near Raj Park Hotel, Chennai 600018", source: agarwalBranches,
    technologies: [{ id: "phaco", scope: "branch", source: deepa }, { id: "flacs", scope: "branch", source: deepa }],
    surgeons: [{ name: "Dr. Deepa Chitra", focus: "Cataract surgery, including topical phacoemulsification and FLACS, as described in the official profile.", scope: "branch", source: deepa }],
  },
  {
    id: "agarwal-bandra", name: "Dr Agarwal’s Eye Hospital", branch: "Bandra West (CEDS)", city: "Mumbai", kind: "Eye hospital",
    location: "4 Hilton, first floor, 35-A Hill Road, opposite Elco Market, Bandra West, Mumbai 400050", source: agarwalBranches,
    technologies: [],
    surgeons: [{ name: "Dr. Drinal R. Lisbo", focus: "Ophthalmology and cataract care; confirm procedure and consulting availability directly.", scope: "branch", source: drinal }],
  },
  {
    id: "agarwal-kalyan", name: "Dr Agarwal’s Eye Hospital", branch: "Kalyan", city: "Kalyan", kind: "Eye hospital",
    location: "2nd floor, Diwadkar Complex, Chhatrapati Shivaji Maharaj Chowk, JijaMata Colony, Kalyan 421301", source: agarwalBranches,
    technologies: [],
    surgeons: [{ name: "Dr. Sonal Desai", focus: "Cornea and cataract surgery; official profile documents phacoemulsification experience, not installed branch equipment.", scope: "branch", source: sonal }],
  },
  {
    id: "agarwal-rajouri", name: "Dr Agarwal’s Eye Hospital", branch: "Rajouri Garden", city: "Delhi", kind: "Eye hospital",
    location: "A2/41, first floor above Trends, near Rajouri Garden metro gate 8, Najafgarh Road, New Delhi 110027", source: agarwalBranches,
    technologies: [],
    surgeons: [{ name: "Dr. Bhavatharini M", focus: "Cornea, cataract and general ophthalmology, as listed in the official Delhi team directory.", scope: "branch", source: delhiDoctors }],
  },
  {
    id: "centre-for-sight-delhi", name: "Centre for Sight", branch: "Delhi centres · confirm exact branch", city: "Delhi", kind: "Eye hospital",
    location: "Delhi — select and confirm the individual centre on the official website", source: cfs,
    technologies: [{ id: "phaco", scope: "provider", source: cfs }, { id: "flacs", scope: "provider", source: cfs }],
    surgeons: [{ name: "Dr. Gaurav Bharti", focus: "Cataract specialist; official profile describes phacoemulsification experience.", scope: "provider", source: { label: "Official surgeon profile", url: "https://www.centreforsight.net/doctor/dr-gaurav-bharti" } }],
  },
  {
    id: "sankara-chennai", name: "Sankara Nethralaya", branch: "Chennai · cataract department", city: "Chennai", kind: "Eye hospital",
    location: "Chennai — confirm the consultation campus directly", source: sankara,
    technologies: [{ id: "phaco", scope: "provider", source: sankara }, { id: "flacs", scope: "provider", source: sankara }],
    surgeons: [{ name: "Dr. Suchitra Pradeep", focus: "Uveitis and cataract services, including complicated cataracts, as described in the official profile.", scope: "provider", source: { label: "Official surgeon profile", url: "https://www.sankaranethralaya.org/doctors/dr-suchitra-pradeep.html" } }],
  },
  {
    id: "lvpei-hyderabad", name: "L V Prasad Eye Institute", branch: "Kallam Anji Reddy Campus", city: "Hyderabad", kind: "Eye hospital",
    location: "Kallam Anji Reddy Campus, Hyderabad — confirm clinic and arrival instructions directly", source: { label: "Official Hyderabad campus", url: "https://lvpei.org/contact-us/contact-hyderabad" },
    technologies: [],
    surgeons: [{ name: "Dr. Anubha Rathi", focus: "Cornea, anterior segment, cataract and refractive surgery, as listed in the official profile.", scope: "branch", source: { label: "Official surgeon profile", url: "https://www.lvpei.org/team-members/dr-anubha-rathi/" } }],
  },
  {
    id: "narayana-bannerghatta", name: "Narayana Nethralaya", branch: "Bannerghatta Road", city: "Bengaluru", kind: "Eye hospital",
    location: "Bannerghatta Road, Bengaluru — confirm the exact address with the centre", source: { label: "Official centres directory", url: "https://www.narayananethralaya.org/category/doctors/" },
    technologies: [{ id: "phaco", scope: "provider", source: narayana }, { id: "mics", scope: "provider", source: narayana }, { id: "flacs", scope: "provider", source: narayana }],
    surgeons: [{ name: "Dr. Narendra K P", focus: "Cataract and glaucoma; official profile lists the Bannerghatta Road practice location.", scope: "branch", source: { label: "Official surgeon profile", url: "https://doctors.narayananethralaya.org/doctorProfile/dr-narendra-k-p/" } }],
  },
  {
    id: "hvdesai-pune", name: "PBMA’s H. V. Desai Eye Hospital", branch: "Hadapsar · main campus", city: "Pune", kind: "Eye hospital",
    location: "Hadapsar, Pune — confirm the exact clinic address directly", source: { label: "Official hospital website", url: "https://www.hvdeh.org/" },
    technologies: [{ id: "phaco", scope: "provider", source: desai }], surgeons: [],
  },
  {
    id: "disha-gariahat", name: "Disha Eye Hospitals", branch: "Gariahat", city: "Kolkata", kind: "Eye hospital",
    location: "Gariahat, Kolkata — confirm the exact address and consulting location directly", source: { label: "Official Gariahat hospital page", url: "https://dishaeye.org/our-hospitals/disha-eye-hospital-gariahat/" },
    technologies: [{ id: "phaco", scope: "provider", source: disha }, { id: "flacs", scope: "provider", source: disha }],
    surgeons: [{ name: "Dr. Aaditya Bajaj", focus: "Cornea and cataract; official service directory lists this clinical interest. Confirm his current branch directly.", scope: "provider", source: disha }],
  },
  {
    id: "shroff-mumbai", name: "Shroff Eye Hospital", branch: "Bandra West & Marine Drive · confirm branch", city: "Mumbai", kind: "Eye hospital",
    location: "Bandra West and Marine Drive, Mumbai — confirm the desired consultation location directly", source: { label: "Official hospital website", url: "https://www.shroffeye.org/" },
    technologies: [], surgeons: [],
  },
];