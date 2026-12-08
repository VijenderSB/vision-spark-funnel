import { z } from "zod";
import { hasLinkOrMarkup } from "@/lib/security/spam";

// Shared (client + server) definitions for the Aditi chat enquiry.
// Field capture and validation are deterministic; the server re-validates everything.

export const chatTopics = [
  "Surgery cost",
  "Mediclaim coverage",
  "Lens options",
  "Blurred vision",
  "Cataract problem",
  "Counsellor callback",
  "General question",
] as const;
export type ChatTopic = (typeof chatTopics)[number];

export const ageGroups = ["Below 40", "40-49", "50-59", "60-69", "70-79", "80+"] as const;
export type AgeGroup = (typeof ageGroups)[number];

export const mediclaimStatuses = ["yes", "no", "not_sure"] as const;
export type MediclaimStatus = (typeof mediclaimStatuses)[number];

export const cataractStatuses = ["yes", "no", "not_sure"] as const;
export type CataractStatus = (typeof cataractStatuses)[number];

export const insurerPanels = ["Personal", "Corporate", "CGHS", "ECHS", "DGEHS", "Ayushman Bharat", "Other", "Not sure"] as const;

export function ageToGroup(age: number): AgeGroup {
  if (age < 40) return "Below 40";
  if (age < 50) return "40-49";
  if (age < 60) return "50-59";
  if (age < 70) return "60-69";
  if (age < 80) return "70-79";
  return "80+";
}

/** Source page path only — never query strings or fragments. */
export function cleanSourcePath(path: string): string {
  const p = (path || "/").split(/[?#]/)[0].toLowerCase().replace(/[^a-z0-9/_-]/g, "").slice(0, 200);
  return p.startsWith("/") ? p : `/${p}`;
}

const freeText = (max: number) =>
  z.string().trim().min(2).max(max).regex(/^[\p{L}\p{M}\p{N} .,'()&/-]+$/u);

export const chatFieldsSchema = z.object({
  age: z.number().int().min(1).max(120).nullable().optional(),
  ageGroup: z.enum(ageGroups).nullable().optional(),
  mediclaim: z.enum(mediclaimStatuses).nullable().optional(),
  insurer: freeText(80).nullable().optional(),
  location: freeText(80).nullable().optional(),
  name: z.string().trim().min(2).max(80).regex(/^[\p{L}\p{M} .'-]+$/u).nullable().optional(),
  cataract: z.enum(cataractStatuses).nullable().optional(),
  vision: freeText(200).nullable().optional(),
  topic: z.enum(chatTopics).optional(),
});
export type ChatFields = z.infer<typeof chatFieldsSchema>;

export const createChatEnquirySchema = z.object({
  phone: z.string().trim().min(7).max(24),
  consent: z.literal(true),
  topic: z.enum(chatTopics),
  sourcePath: z.string().max(400).transform(cleanSourcePath),
  fields: chatFieldsSchema.optional(),
});

export const updateChatEnquirySchema = z.object({
  id: z.string().uuid(),
  token: z.string().regex(/^[a-f0-9]{64}$/),
  fields: chatFieldsSchema,
});

export const askAditiSchema = z.object({
  message: z.string().trim().min(1).max(500).refine((v) => !hasLinkOrMarkup(v)),
  lang: z.enum(["en", "hi", "hinglish"]),
});
