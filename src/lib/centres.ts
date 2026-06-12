import drVkTewari from "@/assets/dr-vk-tewari.png.asset.json";
import drPiyushKapur from "@/assets/dr-piyush-kapur.png.asset.json";
import drSanjayKhanna from "@/assets/dr-sanjay-khanna.png.asset.json";

export type Location = {
  label: string;
  address: string;
  phone: string;
  hours: string;
};

export type Doctor = {
  name: string;
  title: string;
  qualifications: string;
  experience: string;
  bio: string;
  image?: string;
};

export type Testimonial = {
  name: string;
  location: string;
  quote: string;
  rating: number;
};

export type Centre = {
  slug: string;
  name: string;
  tagline: string;
  about: string;
  description: string;
  services: string[];
  highlights: string[];
  locations: Location[];
  doctor: Doctor;
  testimonials: Testimonial[];
};

export const centres: Record<string, Centre> = {
  "healing-touch": {
    slug: "healing-touch",
    name: "Healing Touch Eye Centre",
    tagline: "Compassionate care, advanced eye surgery",
    about:
      "Healing Touch Eye Centre is a trusted multi-speciality eye care facility offering advanced cataract, refractive and retina care with a patient-first approach.",
    description:
      "For over two decades, Healing Touch Eye Centre has been a name families in West Delhi turn to for trusted eye care. Our centres in Janakpuri and Vikaspuri combine the latest robotic and laser surgical platforms with the warmth of a neighbourhood clinic — so you get hospital-grade outcomes without the hospital-grade stress. From your first OPD visit to post-surgery follow-ups, a dedicated counsellor walks with you, helps you understand IOL options, and coordinates insurance approvals. We perform high volumes of cataract, LASIK, glaucoma and retina procedures every month, with a strong focus on premium IOLs that help patients become spectacle-free after surgery.",
    services: [
      "Robotic Laser Cataract Surgery",
      "Premium IOL Implantation (Multifocal, EDOF, Toric)",
      "Glaucoma Evaluation & Management",
      "Retina & Diabetic Eye Care",
      "LASIK & Refractive Surgery",
      "Comprehensive Eye Check-ups",
    ],
    highlights: [
      "Modern operation theatres with HEPA filtration",
      "Experienced cataract & refractive surgeons",
      "Cashless insurance, CGHS, ECHS & corporate panels",
      "Day-care surgery with quick recovery",
    ],
    locations: [
      {
        label: "Janakpuri",
        address: "Healing Touch Eye Centre, Janakpuri, New Delhi",
        phone: "+91 98100 00001",
        hours: "Mon–Sat · 9:00 AM – 7:00 PM",
      },
      {
        label: "Vikaspuri",
        address: "Healing Touch Eye Centre, Vikaspuri, New Delhi",
        phone: "+91 98100 00002",
        hours: "Mon–Sat · 9:00 AM – 7:00 PM",
      },
    ],
    doctor: {
      name: "Dr. Piyush Kapur",
      title: "Director & Senior Cataract Surgeon",
      qualifications: "MBBS, MS (Ophthalmology)",
      experience: "25+ years",
      bio: "Dr. Piyush Kapur is a leading cataract and refractive surgeon known for his expertise in premium IOL implantation and bladeless cataract surgery. He has performed thousands of successful procedures and is recognised for his patient-first approach and master-level surgical precision.",
      image: drPiyushKapur.url,
    },
    testimonials: [
      {
        name: "Sunita Mehra",
        location: "Janakpuri",
        quote:
          "The team made my mother's cataract surgery so smooth. She could read the newspaper the very next morning without glasses!",
        rating: 5,
      },
      {
        name: "Rakesh Khanna",
        location: "Vikaspuri",
        quote:
          "Honest counselling, no upselling. The doctor explained every IOL option and helped me choose what truly fit my lifestyle.",
        rating: 5,
      },
      {
        name: "Pooja Sharma",
        location: "Janakpuri",
        quote:
          "Spotless centre and very caring staff. My LASIK was painless and I was back at work in 2 days.",
        rating: 5,
      },
    ],
  },
  "tewari": {
    slug: "tewari",
    name: "Tewari Eye Centre",
    tagline: "Decades of trust in eye care excellence",
    about:
      "Tewari Eye Centre delivers world-class cataract and refractive surgery backed by decades of clinical experience and modern surgical technology.",
    description:
      "Tewari Eye Centre is one of NCR's most respected eye-care institutions, with flagship centres in Noida Sector 55 and Vaishali, Ghaziabad. Built around a research-driven approach, the centre brings together fellowship-trained surgeons, advanced diagnostic imaging and the newest generation of intra-ocular lenses. Patients are evaluated using detailed biometry and corneal topography before any procedure, so every IOL recommendation is genuinely customised. The centre is particularly known for complex cataract cases, premium toric and trifocal IOLs, and a strong cornea & dry-eye programme that supports patients across NCR.",
    services: [
      "MICS Phaco Cataract Surgery",
      "Premium & Toric IOL Solutions",
      "LASIK & Refractive Surgery",
      "Cornea & Dry Eye Clinic",
      "Pediatric Ophthalmology",
      "Glaucoma & Retina Services",
    ],
    highlights: [
      "Highly experienced surgeon team",
      "Advanced diagnostic imaging suite",
      "Personalised pre & post-op care",
      "Insurance & panel facilitation",
    ],
    locations: [
      {
        label: "Sector 55, Noida",
        address: "Tewari Eye Centre, Sector 55, Noida",
        phone: "+91 98100 00003",
        hours: "Mon–Sat · 9:00 AM – 7:30 PM",
      },
      {
        label: "Vaishali, Ghaziabad",
        address: "Tewari Eye Centre, Vaishali, Ghaziabad",
        phone: "+91 98100 00004",
        hours: "Mon–Sat · 9:00 AM – 7:30 PM",
      },
    ],
    doctor: {
      name: "Dr. V. K. Tewari",
      title: "Founder & Chief Cataract Surgeon",
      qualifications: "MBBS, MS (Ophthalmology)",
      experience: "30+ years",
      bio: "Dr. V. K. Tewari is widely regarded as one of NCR's leading phaco surgeons. His expertise spans premium IOLs, complex cataracts and refractive surgery, with a strong commitment to evidence-based, personalised care.",
      image: drVkTewari.url,
    },
    testimonials: [
      {
        name: "Anil Verma",
        location: "Noida",
        quote:
          "Trifocal lens surgery here changed my life — I no longer need reading or distance glasses. Highly professional team.",
        rating: 5,
      },
      {
        name: "Meera Joshi",
        location: "Vaishali",
        quote:
          "From OPD to discharge everything was on schedule. The doctor patiently answered every single question my family had.",
        rating: 5,
      },
      {
        name: "Suresh Bansal",
        location: "Noida",
        quote:
          "Got both eyes operated within a week. The visual outcome is honestly better than I expected at my age.",
        rating: 5,
      },
    ],
  },
  "khanna": {
    slug: "khanna",
    name: "Khanna Eye Centre",
    tagline: "Precision eye surgery with a personal touch",
    about:
      "Khanna Eye Centre specialises in robotic-assisted cataract surgery and premium IOL solutions designed to reduce dependence on glasses.",
    description:
      "Located in the heart of Model Town, Khanna Eye Centre is a boutique, surgeon-led practice focused on precision cataract and refractive care. The centre is known for early adoption of robotic-assisted, bladeless cataract surgery and offers the full premium IOL portfolio — including Tecnis, AcrySof and Zeiss platforms. Every patient is personally evaluated by the senior surgeon, with detailed lifestyle counselling to recommend the IOL that best matches their daily activities, hobbies and reading habits. Free pre-surgical evaluation camps are organised regularly for senior citizens in the neighbourhood.",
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
    locations: [
      {
        label: "Model Town",
        address: "Khanna Eye Centre, Model Town, New Delhi",
        phone: "+91 98100 00005",
        hours: "Mon–Sat · 9:30 AM – 7:00 PM",
      },
    ],
    doctor: {
      name: "Dr. Sanjay Khanna",
      title: "Director & Senior Cataract Surgeon",
      qualifications: "MBBS, MS (Ophthalmology)",
      experience: "28+ years",
      bio: "Dr. Sanjay Khanna is among the early adopters of femto-laser and robotic cataract surgery in Delhi. He has performed thousands of premium IOL implants and is known for his meticulous surgical technique and warm patient care.",
      image: drSanjayKhanna.url,
    },
    testimonials: [
      {
        name: "Harish Chandra",
        location: "Model Town",
        quote:
          "Bladeless cataract surgery was effortless. Doctor saab personally called the next day to check on me — rare these days.",
        rating: 5,
      },
      {
        name: "Kiran Bedi",
        location: "Ashok Vihar",
        quote:
          "EDOF lens recommended by Dr. Khanna has given me crystal-clear vision for both my laptop and driving.",
        rating: 5,
      },
      {
        name: "Mahesh Gupta",
        location: "Model Town",
        quote:
          "Transparent pricing, world-class lenses, and a clinic that feels like family. Strongly recommend.",
        rating: 5,
      },
    ],
  },
};

export const centreList = Object.values(centres);
