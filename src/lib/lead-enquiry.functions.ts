import { createServerFn } from "@tanstack/react-start";
import { leadEnquirySchema } from "@/lib/lead-enquiry-schema";
export { leadTopics, leadEnquirySchema } from "@/lib/lead-enquiry-schema";
export type { LeadEnquiryInput } from "@/lib/lead-enquiry-schema";

async function requestFingerprint(): Promise<string> {
  const { getRequest } = await import("@tanstack/react-start/server");
  const request = getRequest();
  const fwd = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = fwd || request.headers.get("cf-connecting-ip") || "unknown";
  const ua = request.headers.get("user-agent")?.slice(0, 200) || "unknown";
  const bytes = new TextEncoder().encode(`${ip}|${ua}|lead-enquiry`);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export const submitLeadEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => leadEnquirySchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website) return { success: true as const };
    if (Date.now() - data.startedAt < 3000) {
      throw new Error("The form was submitted too quickly. Please try again.");
    }

    const fp = await requestFingerprint();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();

    const [fpCount, mobileCount] = await Promise.all([
      supabaseAdmin
        .from("lead_enquiries")
        .select("id", { count: "exact", head: true })
        .eq("request_fingerprint", fp)
        .gte("created_at", oneHourAgo),
      supabaseAdmin
        .from("lead_enquiries")
        .select("id", { count: "exact", head: true })
        .eq("mobile", data.mobile)
        .gte("created_at", oneHourAgo),
    ]);
    if (fpCount.error || mobileCount.error) {
      throw new Error("Your enquiry could not be saved. Please try again.");
    }
    if ((fpCount.count ?? 0) >= 5 || (mobileCount.count ?? 0) >= 3) {
      throw new Error("Too many enquiries submitted. Please try again later.");
    }

    const { error } = await supabaseAdmin.from("lead_enquiries").insert({
      name: data.name,
      mobile: data.mobile,
      city: data.city,
      topic: data.topic,
      message: data.message || null,
      source_path: data.sourcePath,
      request_fingerprint: fp,
      ...{ age: data.age ?? null },
    });
    if (error) throw new Error("Your enquiry could not be saved. Please try again.");
    // The enquiry is saved; an email problem must never turn that into an error for the visitor.
    try {
      const { sendLeadEmail } = await import("@/lib/lead-email.server");
      await sendLeadEmail({
        source: "Website form",
        phone: data.mobile,
        name: data.name,
        age: data.age ?? null,
        location: data.city,
        topic: data.topic,
        message: data.message || null,
        sourcePath: data.sourcePath,
      });
    } catch {
      console.warn("[lead-email] skipped");
    }
    return { success: true as const };
  });
