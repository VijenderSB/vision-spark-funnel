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

async function requestFingerprint(): Promise<string> {
  const { getRequest } = await import("@tanstack/react-start/server");
  const request = getRequest();
  const fwd = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = fwd || request.headers.get("cf-connecting-ip") || "unknown";
  const ua = request.headers.get("user-agent")?.slice(0, 200) || "unknown";
  const bytes = new TextEncoder().encode(`${ip}|${ua}|iol-price`);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export const submitIolPriceEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => iolPriceEnquirySchema.parse(input))
  .handler(async ({ data }) => {
    // Honeypot: silently accept bot submissions without storing them.
    if (data.website) return { success: true as const };
    // Timing check: genuine users need a few seconds to complete the form.
    if (Date.now() - data.startedAt < 3000) {
      throw new Error("The form was submitted too quickly. Please try again.");
    }

    const fp = await requestFingerprint();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();

    const [fpCount, mobileCount] = await Promise.all([
      supabaseAdmin.from("iol_price_enquiries").select("id", { count: "exact", head: true }).eq("request_fingerprint", fp).gte("created_at", oneHourAgo),
      supabaseAdmin.from("iol_price_enquiries").select("id", { count: "exact", head: true }).eq("mobile", data.mobile).gte("created_at", oneHourAgo),
    ]);
    if ((fpCount.count ?? 0) >= 5 || (mobileCount.count ?? 0) >= 3) {
      throw new Error("Too many enquiries submitted. Please try again later.");
    }

    const { error } = await supabaseAdmin.from("iol_price_enquiries").insert({
      patient_name: data.patientName,
      mobile: data.mobile,
      city: data.city,
      age: data.age,
      payment_category: data.paymentCategory,
      iol_context: data.iolContext,
      source_path: data.sourcePath,
      request_fingerprint: fp,
    });
    if (error) throw new Error("Your enquiry could not be saved. Please try again.");
    return { success: true as const };
  });
