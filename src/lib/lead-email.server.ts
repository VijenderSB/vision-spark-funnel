
// Emails every new lead (Aditi chat + website enquiry forms) to the counselling inbox via SMTP.
// Configure on the server (Hostinger env vars):
//   SMTP_PASS        password of the sending mailbox (required; email is off without it)
//   LEAD_EMAIL_TO    recipient(s), comma-separated (required)
//   LEAD_EMAIL_FROM  sender, default noreply@transesstechnologies.com
//   SMTP_HOST / SMTP_PORT / SMTP_USER  default smtp.hostinger.com / 465 / LEAD_EMAIL_FROM
// Sending never blocks or fails the save; errors are logged without personal data.

export type LeadEmail = {
  source: "Aditi chat" | "Website form";
  enquiryId?: string;
  phone: string;
  name?: string | null;
  age?: number | null;
  ageGroup?: string | null;
  location?: string | null;
  vision?: string | null;
  mediclaim?: string | null;
  insurer?: string | null;
  topic?: string | null;
  message?: string | null;
  sourcePath?: string | null;
  /** True when the database save failed: this email is then the only copy of the lead. */
  notSaved?: boolean;
};

const esc = (v: string) => v.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

function rows(lead: LeadEmail): Array<[string, string]> {
  const phone = /^[6-9]\d{9}$/.test(lead.phone) ? `+91 ${lead.phone}` : lead.phone;
  const mediclaim = lead.mediclaim === "yes" ? "Yes" : lead.mediclaim === "no" ? "No" : lead.mediclaim === "not_sure" ? "Not sure" : null;
  const list: Array<[string, string | null | undefined]> = [
    ["⚠ Database", lead.notSaved ? "NOT SAVED (database unavailable) – this email is the only copy of this lead" : null],
    ["Mobile", phone],
    ["Name", lead.name],
    ["Age", lead.age != null ? String(lead.age) : lead.ageGroup],
    ["Location", lead.location],
    ["Vision problem", lead.vision],
    ["Insurance / mediclaim", [mediclaim, lead.insurer].filter(Boolean).join(" – ") || null],
    ["Topic", lead.topic],
    ["Message", lead.message],
    ["Source", lead.source],
    ["Page", lead.sourcePath ? `https://www.cataractrx.com${lead.sourcePath}` : null],
    ["Received", new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) + " IST"],
    ["Enquiry ID", lead.enquiryId],
  ];
  return list.filter((r): r is [string, string] => !!r[1]);
}

function smtpConfig() {
  const from = process.env.LEAD_EMAIL_FROM || "noreply@transesstechnologies.com";
  const port = Number(process.env.SMTP_PORT || 465);
  return {
    pass: process.env.SMTP_PASS,
    to: process.env.LEAD_EMAIL_TO,
    from,
    host: process.env.SMTP_HOST || "smtp.hostinger.com",
    port,
    user: process.env.SMTP_USER || from,
  };
}

export type SendResult = { ok: true } | { ok: false; reason: string };

async function deliver(subject: string, text: string, html: string): Promise<SendResult> {
  const cfg = smtpConfig();
  if (!cfg.pass) return { ok: false, reason: "SMTP_PASS not set" };
  if (!cfg.to) return { ok: false, reason: "LEAD_EMAIL_TO not set" };
  try {
    const nodemailer = await import("nodemailer");
    const transport = nodemailer.createTransport({
      host: cfg.host,
      port: cfg.port,
      secure: cfg.port === 465,
      auth: { user: cfg.user, pass: cfg.pass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
    await transport.sendMail({ from: `"CataractRx Leads" <${cfg.from}>`, to: cfg.to, subject: subject.replace(/[\r\n]+/g, " ").slice(0, 200), text, html });
    return { ok: true };
  } catch (err) {
    const e = (err ?? {}) as { code?: unknown; responseCode?: unknown; response?: unknown; message?: unknown };
    const reason = [e.code, e.responseCode, typeof e.response === "string" ? e.response : e.message]
      .filter(Boolean)
      .map(String)
      .join(" ")
      .slice(0, 200);
    console.warn(`[lead-email] send failed: ${reason}`);
    return { ok: false, reason: reason || "unknown error" };
  }
}

/** Emails a lead. Awaited (max ~20 s) so the host cannot drop it after the response; never throws. */
export async function sendLeadEmail(lead: LeadEmail): Promise<SendResult> {
  const data = rows(lead);
  const where = (lead.location ? ` – ${lead.location}` : "") + (lead.notSaved ? " [NOT SAVED IN DATABASE]" : "");
  const html = `<h2 style="font-family:Arial,sans-serif;color:#0f5d4f">New cataract lead</h2><table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${data
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#555;vertical-align:top">${esc(k)}</td><td style="padding:6px 0;font-weight:600">${esc(v)}</td></tr>`)
    .join("")}</table>`;
  const timeout = new Promise<SendResult>((resolve) => setTimeout(() => resolve({ ok: false, reason: "timeout" }), 20_000));
  return Promise.race([deliver(`New cataract lead (${lead.source})${where}`, data.map(([k, v]) => `${k}: ${v}`).join("\n"), html), timeout]);
}
