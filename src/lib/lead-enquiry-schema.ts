import { z } from "zod";
import { hasLinkOrMarkup } from "@/lib/security/spam";

const NO_LINKS = "Please remove web links or email addresses.";

export const leadTopics = ["Appointment callback", "Price estimate", "Insurance & cashless", "General question"] as const;

export const leadEnquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80).refine((v) => !hasLinkOrMarkup(v), NO_LINKS),
  mobile: z.string().regex(/^[6-9][0-9]{9}$/, "Enter a valid 10-digit Indian mobile number"),
  city: z.string().trim().min(2, "Enter your city").max(80).regex(/^[\p{L}\p{M} .'-]+$/u, "Enter a valid city"),
  topic: z.enum(leadTopics),
  message: z.string().trim().max(500, "Keep the message under 500 characters").refine((v) => !hasLinkOrMarkup(v), NO_LINKS).optional().or(z.literal("")),
  sourcePath: z.string().trim().min(1).max(200).regex(/^\/[a-z0-9/_-]*$/i),
  website: z.string().max(0),
  startedAt: z.number().int().positive(),
  kind: z.enum(["general", "screening"]).default("general"),
  age: z.number().int("Enter age in whole years").min(1, "Enter an age from 1 to 120").max(120, "Enter an age from 1 to 120").optional(),
}).superRefine((data, ctx) => {
  if (data.kind === "screening" && data.age === undefined) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["age"], message: "Enter your age" });
  }
});

export type LeadEnquiryInput = z.input<typeof leadEnquirySchema>;