import { normalizePhone } from "@/lib/aditi/phone";
import { ageToGroup, cleanSourcePath, type ChatFields, type ChatTopic } from "@/lib/aditi/schema";

// Server-only logic for the Aditi chatbot. Never log phone numbers, names or tokens.

const SAVE_ERROR = "Your enquiry could not be saved. Please try again.";
const saveError = (stage: string) => new Error(`${SAVE_ERROR} (${stage})`);

async function sha256Hex(text: string): Promise<string> {
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** Same fingerprint scheme as the website enquiry form, so rate limits are shared. */
export async function requestFingerprint(): Promise<string> {
  const { getRequest } = await import("@tanstack/react-start/server");
  const request = getRequest();
  const { clientIp } = await import("@/lib/security/client-ip");
  const ip = clientIp(request.headers);
  const ua = request.headers.get("user-agent")?.slice(0, 200) || "unknown";
  return sha256Hex(`${ip}|${ua}|lead-enquiry`);
}

function fieldsToColumns(fields: ChatFields | undefined) {
  const cols: Record<string, unknown> = {};
  if (!fields) return cols;
  if (fields.age !== undefined) {
    cols.age = fields.age;
    if (fields.age !== null) cols.age_group = ageToGroup(fields.age);
  }
  if (fields.ageGroup !== undefined && cols.age_group === undefined)
    cols.age_group = fields.ageGroup;
  if (fields.mediclaim !== undefined) cols.mediclaim_status = fields.mediclaim;
  if (fields.insurer !== undefined) cols.insurer_panel = fields.insurer;
  if (fields.location !== undefined) cols.city = fields.location;
  if (fields.name !== undefined) cols.name = fields.name;
  if (fields.cataract !== undefined) cols.cataract_status = fields.cataract;
  if (fields.vision !== undefined)
    cols.message = fields.vision ? `Vision problem: ${fields.vision}` : null;
  if (fields.topic !== undefined) cols.topic = fields.topic;
  return cols;
}

export async function createChatEnquiry(input: {
  phone: string;
  topic: ChatTopic;
  sourcePath: string;
  fields?: ChatFields;
}): Promise<{ id: string; token: string }> {
  const phone = normalizePhone(input.phone);
  if (!phone.ok) throw new Error("Please enter a valid mobile number.");

  let fp: string;
  try {
    fp = await requestFingerprint();
  } catch (err) {
    console.error("[aditi] fingerprint failed", err instanceof Error ? err.message : "");
    throw saveError("A1");
  }
  let supabaseAdmin: (typeof import("@/integrations/supabase/client.server"))["supabaseAdmin"];
  try {
    ({ supabaseAdmin } = await import("@/integrations/supabase/client.server"));
  } catch (err) {
    console.error("[aditi] db client failed", err instanceof Error ? err.message : "");
    return emailOnlyFallback(phone.value, input, "A2");
  }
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
      .eq("mobile", phone.value)
      .gte("created_at", oneHourAgo),
  ]);
  // Counts unreadable = database likely down: skip these limits (the server-wide limit still applies).
  if (!fpCount.error && !mobileCount.error && ((fpCount.count ?? 0) >= 6 || (mobileCount.count ?? 0) >= 3)) {
    throw new Error("Too many enquiries from this device or number. Please try again later.");
  }

  const tokenBytes = new Uint8Array(32);
  globalThis.crypto.getRandomValues(tokenBytes);
  const token = Array.from(tokenBytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  const now = new Date().toISOString();

  const { data, error } = await supabaseAdmin
    .from("lead_enquiries")
    .insert({
      source: "aditi_chat",
      mobile: phone.value,
      topic: input.topic,
      source_path: cleanSourcePath(input.sourcePath),
      request_fingerprint: fp,
      contact_consent: true,
      contact_consent_at: now,
      update_token_hash: await sha256Hex(token),
      updated_at: now,
      ...fieldsToColumns(input.fields),
    })
    .select("id, created_at, topic, source_path")
    .single();
  if (error || !data) {
    console.error("[aditi] insert failed", error?.code ?? "", error?.message ?? "");
    return emailOnlyFallback(phone.value, input, "A4", token);
  }

  const f = input.fields ?? {};
  try {
    const { sendLeadEmail } = await import("@/lib/lead-email.server");
    await sendLeadEmail({
      source: "Aditi chat",
      enquiryId: data.id,
      phone: phone.value,
      age: f.age ?? null,
      ageGroup: f.ageGroup ?? null,
      location: f.location ?? null,
      vision: f.vision ?? null,
      mediclaim: f.mediclaim ?? null,
      insurer: f.insurer ?? null,
      topic: data.topic,
      sourcePath: data.source_path,
    });
  } catch {
    console.warn("[aditi] lead email skipped");
  }
  await notifyTeam({
    enquiry_id: data.id,
    phone: phone.value,
    topic: data.topic,
    source_path: data.source_path,
    created_at: data.created_at,
  });
  return { id: data.id, token };
}

/** Database unavailable: email the lead so it is never lost. Fails only if the email also fails. */
async function emailOnlyFallback(
  phone: string,
  input: { topic: ChatTopic; sourcePath: string; fields?: ChatFields },
  stage: string,
  token?: string,
): Promise<{ id: string; token: string }> {
  const f = input.fields ?? {};
  let ok = false;
  try {
    const { sendLeadEmail } = await import("@/lib/lead-email.server");
    ok = (
      await sendLeadEmail({
        source: "Aditi chat",
        phone,
        age: f.age ?? null,
        ageGroup: f.ageGroup ?? null,
        location: f.location ?? null,
        vision: f.vision ?? null,
        mediclaim: f.mediclaim ?? null,
        insurer: f.insurer ?? null,
        topic: input.topic,
        sourcePath: cleanSourcePath(input.sourcePath),
        notSaved: true,
      })
    ).ok;
  } catch {
    ok = false;
  }
  if (!ok) throw saveError(stage);
  const bytes = new Uint8Array(32);
  globalThis.crypto.getRandomValues(bytes);
  return {
    id: globalThis.crypto.randomUUID(),
    token: token ?? Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join(""),
  };
}

export async function updateChatEnquiry(input: {
  id: string;
  token: string;
  fields: ChatFields;
}): Promise<void> {
  const cols = fieldsToColumns(input.fields);
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const tokenHash = await sha256Hex(input.token);
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const { data, error } = await supabaseAdmin
    .from("lead_enquiries")
    .update({ ...cols, updated_at: new Date().toISOString() })
    .eq("id", input.id)
    .eq("source", "aditi_chat")
    .eq("update_token_hash", tokenHash)
    .gte("created_at", since)
    .select("id");
  if (error) throw new Error(SAVE_ERROR);
  if (!data || data.length !== 1)
    throw new Error("This chat session has expired. Please start a new enquiry.");
}

/**
 * Optional notification to the counselling team. The site had no existing
 * notification channel, so this is off unless LEAD_NOTIFY_WEBHOOK_URL is set
 * (e.g. a Google Apps Script / Zapier / Make webhook the team controls).
 * Failures never block the save and are logged without personal data.
 */
async function notifyTeam(payload: Record<string, unknown>) {
  const url = process.env.LEAD_NOTIFY_WEBHOOK_URL;
  if (!url || !url.startsWith("https://")) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ event: "aditi_enquiry_created", source: "aditi_chat", ...payload }),
      signal: AbortSignal.timeout(4000),
    });
  } catch {
    console.warn("[aditi] lead notification webhook failed");
  }
}

// ---------------------------------------------------------------- AI answers

const LANG_RULE: Record<string, string> = {
  en: "Reply in simple English.",
  hi: "Reply in simple Hindi written in Devanagari script.",
  hinglish:
    "Reply in Hinglish (Hindi words written in Roman script, mixed with common English words), like a friendly Indian counsellor.",
};

const SYSTEM_PROMPT = `You are Aditi, the AI Cataract Care Assistant on CataractRx.com, an Indian patient-education website about cataract surgery.

Rules:
- Answer in 1 to 3 short sentences. Warm, plain, respectful. No lists, no markdown.
- Only discuss cataract, eye-surgery preparation, lenses, mediclaim/insurance basics and booking a counsellor call. For anything else, say politely that you can help with cataract questions.
- Never diagnose, prescribe medicines or drops, predict outcomes, or recommend a specific lens. Say suitability depends on an eye examination.
- Never state prices, price ranges, discounts, EMI availability, doctor names, hospital names or what a specific policy covers. Say a counsellor can share applicable details.
- Never ask for policy numbers, ID documents or payment details. Do not ask for the phone number yourself; the website handles that.
- If the visitor mentions sudden vision loss, severe eye pain, sudden flashes or new floaters, or a curtain-like shadow, tell them to get an immediate in-person eye assessment or go to the nearest emergency eye service.

Approved facts you may use:
- Cataract is clouding of the eye's natural lens; it is common with age and is treated by surgery that replaces the cloudy lens with an artificial intraocular lens (IOL).
- Common symptoms: blurred or cloudy vision, glare, halos around lights, faded colours, difficulty with night driving, frequent change of glasses.
- Lens types: monofocal (clear vision at one distance, glasses usually needed for near), toric (corrects astigmatism), multifocal (distance and near, may cause halos), EDOF (extended range for distance and intermediate).
- Techniques: phaco (small-incision ultrasound) and FLACS (femtosecond laser-assisted). Surgery is usually day-care, one eye at a time.
- Cost depends on the lens, technology, hospital and insurance; mediclaim and government panels such as CGHS, ECHS, DGEHS and Ayushman Bharat may cover cataract surgery subject to policy terms, room/lens limits and hospital eligibility.`;

const recentAsks = new Map<string, number[]>();

function allowAsk(key: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const hits = (recentAsks.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= 25) return false;
  hits.push(now);
  recentAsks.set(key, hits);
  if (recentAsks.size > 5000) {
    for (const [k, v] of recentAsks) if (!v.some((t) => now - t < windowMs)) recentAsks.delete(k);
  }
  return true;
}

/** Returns a short AI answer, or null when AI is not configured/unavailable (the widget then uses its built-in answers). */
export async function askAditiAI(
  message: string,
  lang: "en" | "hi" | "hinglish",
): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.ADITI_OPENAI_MODEL || process.env.OPENAI_MODEL;
  if (!apiKey || !model) return null;
  if (!allowAsk(await requestFingerprint())) return null;

  // Never send contact details to the AI provider.
  const safe = message
    .replace(/(\+|00)?\d[\d\s().-]{5,18}\d/g, "[number]")
    .replace(/\S+@\S+\.\S+/g, "[email]");
  try {
    // Plain HTTPS call (no AI SDK) so the lead-saving path never loads extra packages.
    const res = await fetch(
      `${process.env.OPENAI_BASE_URL || "https://api.openai.com/v1"}/chat/completions`,
      {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: `${SYSTEM_PROMPT}\n\n${LANG_RULE[lang]}` },
            { role: "user", content: safe },
          ],
          max_completion_tokens: 400,
          store: false,
        }),
        signal: AbortSignal.timeout(15000),
      },
    );
    if (!res.ok) throw new Error(`AI HTTP ${res.status}`);
    const json = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
    const text = json.choices?.[0]?.message?.content ?? "";
    const reply = text.replace(/\s+/g, " ").trim();
    if (!reply) return null;
    // Guardrail: drop answers that quote prices, phone numbers or links.
    if (
      /(₹|\bRs\.?\s*\d|\bINR\b|\brupees?\b\s*\d|\d[\d,]*\s*(lakh|lac|हज़ार|हजार|लाख)|https?:\/\/|\d{7,})/i.test(
        reply,
      )
    )
      return null;
    return reply.length > 450 ? `${reply.slice(0, 447).replace(/\s+\S*$/, "")}…` : reply;
  } catch {
    console.warn("[aditi] AI answer unavailable");
    return null;
  }
}
