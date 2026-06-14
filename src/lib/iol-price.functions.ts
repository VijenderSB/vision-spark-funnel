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
  .handler(async ({ data }) => {
    const elapsed = Date.now() - data.startedAt;
    if (elapsed < 1800 || elapsed > 86_400_000) {
      throw new Error("Please reopen the form and try again.");
    }

    const { getRequest } = await import("@tanstack/react-start/server");
    const request = getRequest();
    const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    const clientAddress = forwardedFor || request.headers.get("cf-connecting-ip") || "unknown";
    const userAgent = request.headers.get("user-agent")?.slice(0, 200) || "unknown";
    const fingerprintBytes = new TextEncoder().encode(`${clientAddress}|${userAgent}`);
    const fingerprintHash = await crypto.subtle.digest("SHA-256", fingerprintBytes);
    const requestFingerprint = Array.from(new Uint8Array(fingerprintHash), (byte) => byte.toString(16).padStart(2, "0")).join("");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const [fingerprintResult, mobileResult] = await Promise.all([
      supabaseAdmin.from("iol_price_enquiries").select("id", { count: "exact", head: true }).eq("request_fingerprint", requestFingerprint).gte("created_at", oneHourAgo),
      supabaseAdmin.from("iol_price_enquiries").select("id", { count: "exact", head: true }).eq("mobile", data.mobile).gte("created_at", oneDayAgo),
    ]);

    if (fingerprintResult.error || mobileResult.error) throw new Error("We could not submit your enquiry. Please try again.");
    if ((fingerprintResult.count ?? 0) >= 5 || (mobileResult.count ?? 0) >= 2) {
      throw new Error("Too many enquiries have been submitted. Please try again later.");
    }

    const { error } = await supabaseAdmin.from("iol_price_enquiries").insert({
      patient_name: data.patientName,
      mobile: data.mobile,
      city: data.city,
      age: data.age,
      payment_category: data.paymentCategory,
      iol_context: data.iolContext,
      source_path: data.sourcePath,
      request_fingerprint: requestFingerprint,
    });
    if (error) throw new Error("We could not submit your enquiry. Please try again.");

    return { success: true as const };
  });