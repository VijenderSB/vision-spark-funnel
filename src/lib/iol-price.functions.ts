import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const paymentCategories = ["Cash", "Insurance", "CGHS", "ECHS", "DGEHS", "PSU", "Corporate"] as const;

export const iolPriceEnquirySchema = z.object({
  patientName: z.string().trim().min(2, "Enter the patient's full name").max(80),
  mobile: z.string().regex(/^[6-9][0-9]{9}$/, "Enter a valid 10-digit Indian mobile number"),
  city: z.string().trim().min(2, "Enter the patient's city").max(80).regex(/^[\p{L}\p{M} .'-]+$/u, "Enter a valid city"),
  age: z.coerce.number().int().min(1, "Enter a valid age").max(120, "Enter a valid age"),
  paymentCategory: z.enum(paymentCategories),
  iolContext: z.string().trim().min(2).max(120),
  sourcePath: z.string().trim().min(1).max(200).regex(/^\/[a-z0-9/_-]*$/i),
  website: z.string().max(0),
  startedAt: z.number().int().positive(),
});

export type IolPriceEnquiryInput = z.input<typeof iolPriceEnquirySchema>;

export const submitIolPriceEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => iolPriceEnquirySchema.parse(input))
  .handler(async () => {
    throw new Error("Patient price-enquiry collection is unavailable. Please obtain a written estimate directly from the treating provider.");
  });
