import type { CareProvider, CareSource } from "./care-filter";

export const careReviewedAt = "18 October 2026";
const agarwalBranches: CareSource = { label: "Official hospital directory", url: "https://www.dragarwal.com/eye-hospitals/india/" };
const deepa: CareSource = { label: "Dr. Deepa Chitra official profile", url: "https://www.dragarwal.com/eye-doctors/dr-deepa-chitra/" };
const sonal: CareSource = { label: "Dr. Sonal Desai official profile", url: "https://www.dragarwal.com/eye-doctors/dr-sonal-desai/" };
const drinal: CareSource = { label: "Dr. Drinal R. Lisbo official profile", url: "https://www.dragarwal.com/eye-doctors/dr-drinal-r-lisbo/" };
const delhiDoctors: CareSource = { label: "Official Delhi cataract team", url: "https://www.dragarwal.com/eye-doctors/delhi/cataract-surgery/" };

export const careProviders: CareProvider[] = [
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
];