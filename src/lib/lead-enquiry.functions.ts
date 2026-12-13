import { createServerFn } from "@tanstack/react-start";
import { leadEnquirySchema } from "@/lib/lead-enquiry-schema";
export { leadTopics, leadEnquirySchema } from "@/lib/lead-enquiry-schema";
export type { LeadEnquiryInput } from "@/lib/lead-enquiry-schema";

async function requestFingerprint(): Promise<string> {
  const { getRequest } = await import("@tanstack/react-start/server");
  const request = getRequest();
  const { clientIp } = await import("@/lib/security/client-ip");
  const ip = clientIp(request.headers);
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
    const lead = {
      source: "Website form" as const,
      phone: data.mobile,
      name: data.name,
      age: data.age ?? null,
      location: data.city,
      topic: data.topic,
      message: data.message || null,
      sourcePath: data.sourcePath,
    };
    const { sendLeadEmail } = await import("@/lib/lead-email.server");

    let saved = false;
    let tooMany = false;
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
      const [fpCount, mobileCount] = await Promise.all([
        supabaseAdmin.from("lead_enquiries").select("id", { count: "exact", head: true }).eq("request_fingerprint", fp).gte("created_at", oneHourAgo),
        supabaseAdmin.from("lead_enquiries").select("id", { count: "exact", head: true }).eq("mobile", data.mobile).gte("created_at", oneHourAgo),
      ]);
      // If the counts cannot be read the database is likely down; the server-wide rate limit still applies.
      if (!fpCount.error && !mobileCount.error && ((fpCount.count ?? 0) >= 5 || (mobileCount.count ?? 0) >= 3)) {
        tooMany = true;
        throw new Error("rate");
      }
      const { error } = await supabaseAdmin.from("lead_enquiries").insert({
        name: data.name,
        mobile: data.mobile,
        city: data.city,
        topic: data.topic,
        message: data.message || null,
        source_path: data.sourcePath,
        request_fingerprint: fp,
        age: data.age ?? null,
      });
      if (error) console.error("[lead] insert failed", error.code ?? "", error.message ?? "");
      else saved = true;
    } catch (err) {
      if (tooMany) throw new Error("Too many enquiries submitted. Please try again later.");
      console.error("[lead] database unavailable", err instanceof Error ? err.message : "");
    }

    // Email every lead. When the database is down, the email is the only copy, so it must succeed.
    let emailed = false;
    try {
      emailed = (await sendLeadEmail({ ...lead, notSaved: !saved })).ok;
    } catch {
      console.warn("[lead-email] skipped");
    }
    if (!saved && !emailed) throw new Error("Your enquiry could not be saved. Please try again.");
    return { success: true as const };
  });
