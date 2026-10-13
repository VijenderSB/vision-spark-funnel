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
    slug: "healing-touch", name: "Healing Touch Eye Centre", tagline: "Eye-centre information · West Delhi",
    about: "Directory entry for Healing Touch Eye Centre in the Janakpuri and Vikaspuri areas.",
    description: "Confirm current locations, available clinical services, equipment, charges and insurer or scheme empanelment directly with the centre before making arrangements. This listing is not a recommendation or evidence of outcomes.",
    services: ["Ask about cataract assessment", "Ask about available IOL models", "Confirm follow-up arrangements"],
    highlights: ["Check the treating clinician’s registration", "Request an itemised written estimate", "Confirm emergency contact arrangements"],
    locations: [
      { label: "Janakpuri", address: "Janakpuri, New Delhi — confirm full address directly", phone: "", hours: "Confirm current timings directly" },
      { label: "Vikaspuri", address: "Vikaspuri, New Delhi — confirm full address directly", phone: "", hours: "Confirm current timings directly" },
    ],
    doctor: { name: "Dr. Piyush Kapur", title: "Clinician information", qualifications: "", experience: "", bio: "Confirm the clinician’s current association, medical registration, qualifications and availability directly before arranging care.", image: drPiyushKapur.url },
    testimonials: [],
  },
  tewari: {
    slug: "tewari", name: "Tewari Eye Centre", tagline: "Eye-centre information · Noida and Ghaziabad",
    about: "Directory entry for Tewari Eye Centre in Noida and Vaishali, Ghaziabad.",
    description: "Confirm the exact location, treating clinician, available procedures, lens models and insurance or government-scheme participation directly. Inclusion in this directory does not verify availability or endorse the centre.",
    services: ["Ask about cataract assessment", "Ask about available IOL models", "Confirm follow-up arrangements"],
    highlights: ["Check the treating clinician’s registration", "Request an itemised written estimate", "Confirm emergency contact arrangements"],
    locations: [
      { label: "Sector 55, Noida", address: "Sector 55, Noida — confirm full address directly", phone: "", hours: "Confirm current timings directly" },
      { label: "Vaishali, Ghaziabad", address: "Vaishali, Ghaziabad — confirm full address directly", phone: "", hours: "Confirm current timings directly" },
    ],
    doctor: { name: "Dr. V. K. Tewari", title: "Clinician information", qualifications: "", experience: "", bio: "Confirm the clinician’s current association, medical registration, qualifications and availability directly before arranging care.", image: drVkTewari.url },
    testimonials: [],
  },
  khanna: {
    slug: "khanna", name: "Khanna Eye Centre", tagline: "Eye-centre information · Model Town",
    about: "Directory entry for Khanna Eye Centre in the Model Town area of New Delhi.",
    description: "Contact the centre directly to confirm its address, treating clinicians, services, lens supply, written charges and current empanelment. This directory does not rank providers or establish treatment results.",
    services: ["Ask about cataract assessment", "Ask about available IOL models", "Confirm follow-up arrangements"],
    highlights: ["Check the treating clinician’s registration", "Request an itemised written estimate", "Confirm emergency contact arrangements"],
    locations: [{ label: "Model Town", address: "Model Town, New Delhi — confirm full address directly", phone: "", hours: "Confirm current timings directly" }],
    doctor: { name: "Dr. Sanjay Khanna", title: "Clinician information", qualifications: "", experience: "", bio: "Confirm the clinician’s current association, medical registration, qualifications and availability directly before arranging care.", image: drSanjayKhanna.url },
    testimonials: [],
  },
};
export const centreList = Object.values(centres);
