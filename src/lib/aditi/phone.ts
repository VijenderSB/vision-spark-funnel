// Phone normalisation shared by the chat widget (instant feedback) and the
// server (authoritative validation). Indian mobiles are stored as 10 digits,
// matching the existing website enquiry form; other countries as E.164 (+CC…).

export type PhoneResult =
  | { ok: true; value: string; display: string; country: "IN" | "INTL" }
  | { ok: false; reason: "empty" | "invalid_india" | "invalid" };

export function normalizePhone(raw: string): PhoneResult {
  const input = (raw || "").trim();
  if (!input) return { ok: false, reason: "empty" };
  const hasPlus = /^\s*(\+|00)/.test(input);
  let digits = input.replace(/[^\d]/g, "");
  if (input.trim().startsWith("00")) digits = digits.replace(/^00/, "");
  if (!digits) return { ok: false, reason: "empty" };

  // Indian numbers: 10 digits, or with 91 / 0 prefixes.
  let indian: string | null = null;
  if (!hasPlus && digits.length === 10) indian = digits;
  else if (!hasPlus && digits.length === 11 && digits.startsWith("0")) indian = digits.slice(1);
  else if (digits.length === 12 && digits.startsWith("91")) indian = digits.slice(2);
  else if (hasPlus && digits.startsWith("91")) indian = digits.slice(2);

  if (indian !== null) {
    if (/^[6-9]\d{9}$/.test(indian)) {
      return { ok: true, value: indian, display: `+91 ${indian.slice(0, 5)} ${indian.slice(5)}`, country: "IN" };
    }
    return { ok: false, reason: "invalid_india" };
  }

  if (hasPlus) {
    // E.164: country code 1–3 digits, total 8–15 digits, no leading zero.
    if (/^[1-9]\d{7,14}$/.test(digits)) {
      return { ok: true, value: `+${digits}`, display: `+${digits}`, country: "INTL" };
    }
    return { ok: false, reason: "invalid" };
  }
  return { ok: false, reason: "invalid_india" };
}

/** Finds a phone-like run of digits inside free text (e.g. "call me on 98765 43210"). */
export function findPhoneCandidate(text: string): string | null {
  const m = text.match(/(\+|00)?\d[\d\s().-]{5,18}\d/);
  if (!m) return null;
  const digits = m[0].replace(/\D/g, "");
  return digits.length >= 7 ? m[0] : null;
}

export function maskPhone(value: string): string {
  const d = value.replace(/\D/g, "");
  if (d.length < 6) return value;
  return `${value.startsWith("+") ? "+" : ""}${d.slice(0, 2)}${"•".repeat(Math.max(0, d.length - 4))}${d.slice(-2)}`;
}
