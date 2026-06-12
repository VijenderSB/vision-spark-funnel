export type Centre = {
  slug: string;
  name: string;
  tagline: string;
  about: string;
  services: string[];
  highlights: string[];
  address: string;
  phone: string;
  hours: string;
};

export const centres: Record<string, Centre> = {
  "healing-touch": {
    slug: "healing-touch",
    name: "Healing Touch Eye Centre",
    tagline: "Compassionate care, advanced eye surgery",
    about:
      "Healing Touch Eye Centre is a trusted multi-speciality eye care facility offering advanced cataract, refractive and retina care with a patient-first approach.",
    services: [
      "Robotic Laser Cataract Surgery",
      "Premium IOL Implantation (Multifocal, EDOF, Toric)",
      "Glaucoma Evaluation & Management",
      "Retina & Diabetic Eye Care",
      "Comprehensive Eye Check-ups",
    ],
    highlights: [
      "Modern operation theatres with HEPA filtration",
      "Experienced cataract & refractive surgeons",
      "Cashless insurance, CGHS, ECHS & corporate panels",
      "Day-care surgery with quick recovery",
    ],
    address: "Healing Touch Eye Centre, India",
    phone: "+91 00000 00000",
    hours: "Mon–Sat · 9:00 AM – 7:00 PM",
  },
  "tewari": {
    slug: "tewari",
    name: "Tewari Eye Centre",
    tagline: "Decades of trust in eye care excellence",
    about:
      "Tewari Eye Centre delivers world-class cataract and refractive surgery backed by decades of clinical experience and modern surgical technology.",
    services: [
      "MICS Phaco Cataract Surgery",
      "Premium & Toric IOL Solutions",
      "LASIK & Refractive Surgery",
      "Cornea & Dry Eye Clinic",
      "Pediatric Ophthalmology",
    ],
    highlights: [
      "Highly experienced surgeon team",
      "Advanced diagnostic imaging suite",
      "Personalised pre & post-op care",
      "Insurance & panel facilitation",
    ],
    address: "Tewari Eye Centre, India",
    phone: "+91 00000 00000",
    hours: "Mon–Sat · 9:00 AM – 7:00 PM",
  },
  "khanna": {
    slug: "khanna",
    name: "Khanna Eye Centre",
    tagline: "Precision eye surgery with a personal touch",
    about:
      "Khanna Eye Centre specialises in robotic-assisted cataract surgery and premium IOL solutions designed to reduce dependence on glasses.",
    services: [
      "Robotic Assisted Cataract Surgery",
      "Multifocal, Trifocal & EDOF IOLs",
      "Glaucoma Surgery",
      "Oculoplasty & Lid Surgery",
      "Routine & Specialty Eye Care",
    ],
    highlights: [
      "Premium lens portfolio (Tecnis, AcrySof, Zeiss)",
      "Bladeless, stitchless surgical technique",
      "Cashless & CGHS / ECHS empanelled",
      "Free pre-surgical evaluation camps",
    ],
    address: "Khanna Eye Centre, India",
    phone: "+91 00000 00000",
    hours: "Mon–Sat · 9:00 AM – 7:00 PM",
  },
};

export const centreList = Object.values(centres);
