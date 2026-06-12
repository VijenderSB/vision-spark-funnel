import { useMemo, useState } from "react";
import { z } from "zod";
import { MessageCircle, ShieldCheck, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

// Update this to the clinic's WhatsApp business number (E.164 without "+").
const WHATSAPP_NUMBER = "919999999999";

const insurerOptions = [
  "Star Health", "HDFC ERGO", "ICICI Lombard", "Bajaj Allianz", "Niva Bupa",
  "Care Health", "Tata AIG", "New India Assurance", "Oriental Insurance",
  "United India", "National Insurance", "Aditya Birla Health", "ManipalCigna",
  "Reliance General", "CGHS", "ECHS", "ESIC", "Ayushman Bharat (PMJAY)", "Other",
];

const cityOptions = ["Delhi", "Noida", "Gurugram", "Ghaziabad", "Faridabad", "Other"];

const lensOptions = [
  "Monofocal (Standard)",
  "Toric (Astigmatism)",
  "EDOF (Extended Depth of Focus)",
  "Trifocal / Multifocal (Premium)",
  "Not sure",
];

const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  age: z.coerce.number().int().min(18, "Patient must be 18+").max(110),
  city: z.string().min(1, "Select a city"),
  insurer: z.string().min(1, "Select your insurer"),
  policyNumber: z.string().trim().min(4, "Enter policy number").max(40),
  sumInsured: z.coerce.number().min(50000, "Minimum ₹50,000").max(50000000),
  policyAgeMonths: z.coerce.number().int().min(0).max(600),
  lens: z.string().min(1, "Select preferred lens"),
  eye: z.enum(["Right", "Left", "Both"]),
});

type FormValues = z.input<typeof schema>;
type PreCheck = {
  status: "eligible" | "likely" | "review";
  title: string;
  reasons: string[];
  next: string;
};

function evaluate(v: z.output<typeof schema>): PreCheck {
  const reasons: string[] = [];
  let score = 0;

  if (v.policyAgeMonths >= 24) {
    score += 2;
    reasons.push("24-month cataract waiting period is complete.");
  } else if (v.policyAgeMonths >= 12) {
    score += 1;
    reasons.push(`Policy is ${v.policyAgeMonths} months old — close to waiting period; we will re-confirm with TPA.`);
  } else {
    reasons.push(`Policy is only ${v.policyAgeMonths} months old — cataract waiting period may not be cleared.`);
  }

  if (v.sumInsured >= 300000) {
    score += 2;
    reasons.push(`Sum insured ₹${v.sumInsured.toLocaleString("en-IN")} is sufficient for standard + premium lens.`);
  } else if (v.sumInsured >= 100000) {
    score += 1;
    reasons.push(`Sum insured ₹${v.sumInsured.toLocaleString("en-IN")} covers base surgery; premium IOL upgrade may have partial out-of-pocket.`);
  } else {
    reasons.push(`Sum insured ₹${v.sumInsured.toLocaleString("en-IN")} is low — base surgery may be covered partially.`);
  }

  const govt = ["CGHS", "ECHS", "ESIC", "Ayushman Bharat (PMJAY)"];
  if (govt.includes(v.insurer)) {
    score += 1;
    reasons.push(`${v.insurer} is accepted at our empanelled centres.`);
  } else if (v.insurer !== "Other") {
    score += 1;
    reasons.push(`${v.insurer} is in our cashless network.`);
  } else {
    reasons.push("Please share insurer name — we will confirm network status.");
  }

  if (v.lens.startsWith("Trifocal") || v.lens.startsWith("EDOF")) {
    reasons.push("Premium IOL upgrade typically has a sub-limit — you pay only the difference.");
  }

  let status: PreCheck["status"] = "review";
  let title = "Manual review required";
  let next = "Our insurance desk will call you within 30 minutes to verify your policy.";
  if (score >= 4) {
    status = "eligible";
    title = "Looks eligible for cashless approval";
    next = "Share policy card on WhatsApp — we will start pre-authorisation today.";
  } else if (score >= 2) {
    status = "likely";
    title = "Likely eligible — quick verification needed";
    next = "Send a photo of your policy card on WhatsApp for a final confirmation.";
  }

  return { status, title, reasons, next };
}

function buildWhatsAppMessage(v: z.output<typeof schema>, result: PreCheck) {
  const lines = [
    "Hi Cataract Upgrade team, I would like a cashless mediclaim pre-check.",
    "",
    `Name: ${v.name}`,
    `Phone: +91${v.phone}`,
    `Age: ${v.age}`,
    `City: ${v.city}`,
    `Eye(s): ${v.eye}`,
    `Insurer: ${v.insurer}`,
    `Policy No.: ${v.policyNumber}`,
    `Sum Insured: ₹${v.sumInsured.toLocaleString("en-IN")}`,
    `Policy Age: ${v.policyAgeMonths} months`,
    `Preferred Lens: ${v.lens}`,
    "",
    `Pre-check result: ${result.title}`,
    "Please confirm eligibility and out-of-pocket estimate.",
  ];
  return lines.join("\n");
}

export function MediclaimPreCheck() {
  const [values, setValues] = useState<FormValues>({
    name: "",
    phone: "",
    age: "" as unknown as number,
    city: "",
    insurer: "",
    policyNumber: "",
    sumInsured: "" as unknown as number,
    policyAgeMonths: "" as unknown as number,
    lens: "",
    eye: "Both",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ data: z.output<typeof schema>; check: PreCheck } | null>(null);

  const waLink = useMemo(() => {
    if (!result) return null;
    const text = buildWhatsAppMessage(result.data, result.check);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }, [result]);

  function setField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((p) => ({ ...p, [key]: value }));
    if (errors[key as string]) setErrors((p) => ({ ...p, [key as string]: "" }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        fieldErrors[issue.path[0] as string] = issue.message;
      }
      setErrors(fieldErrors);
      setResult(null);
      return;
    }
    setSubmitting(true);
    setErrors({});
    // Brief simulated processing for UX feel
    setTimeout(() => {
      setResult({ data: parsed.data, check: evaluate(parsed.data) });
      setSubmitting(false);
    }, 450);
  }

  const inputCls =
    "mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40";

  return (
    <section id="precheck" className="border-t border-border/60 bg-background">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs font-medium text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" />
          Free Pre-Check · 60 seconds
        </div>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Check your cashless eligibility on WhatsApp
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Fill your policyholder details — we generate an instant pre-check response and you can send it to our
          insurance desk on WhatsApp with one tap.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          <form onSubmit={onSubmit} className="lg:col-span-3 rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-foreground">Patient name</label>
                <input
                  className={inputCls}
                  value={values.name}
                  maxLength={80}
                  onChange={(e) => setField("name", e.target.value)}
                  placeholder="As on insurance policy"
                />
                {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">Mobile (WhatsApp)</label>
                <div className="mt-1 flex items-stretch overflow-hidden rounded-lg border border-border bg-background focus-within:ring-2 focus-within:ring-primary/40">
                  <span className="border-r border-border bg-secondary/40 px-3 py-2 text-sm text-muted-foreground">+91</span>
                  <input
                    className="w-full bg-transparent px-3 py-2 text-sm text-foreground focus:outline-none"
                    inputMode="numeric"
                    maxLength={10}
                    value={values.phone}
                    onChange={(e) => setField("phone", e.target.value.replace(/\D/g, ""))}
                    placeholder="10-digit mobile"
                  />
                </div>
                {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">Age</label>
                <input
                  className={inputCls}
                  inputMode="numeric"
                  maxLength={3}
                  value={values.age as unknown as string}
                  onChange={(e) => setField("age", e.target.value.replace(/\D/g, "") as unknown as number)}
                  placeholder="e.g. 62"
                />
                {errors.age && <p className="mt-1 text-xs text-destructive">{errors.age}</p>}
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">City</label>
                <select
                  className={inputCls}
                  value={values.city}
                  onChange={(e) => setField("city", e.target.value)}
                >
                  <option value="">Select city</option>
                  {cityOptions.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.city && <p className="mt-1 text-xs text-destructive">{errors.city}</p>}
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">Eye(s)</label>
                <select
                  className={inputCls}
                  value={values.eye}
                  onChange={(e) => setField("eye", e.target.value as FormValues["eye"])}
                >
                  <option value="Right">Right</option>
                  <option value="Left">Left</option>
                  <option value="Both">Both</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">Insurer</label>
                <select
                  className={inputCls}
                  value={values.insurer}
                  onChange={(e) => setField("insurer", e.target.value)}
                >
                  <option value="">Select insurer</option>
                  {insurerOptions.map((i) => <option key={i} value={i}>{i}</option>)}
                </select>
                {errors.insurer && <p className="mt-1 text-xs text-destructive">{errors.insurer}</p>}
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">Policy number</label>
                <input
                  className={inputCls}
                  maxLength={40}
                  value={values.policyNumber}
                  onChange={(e) => setField("policyNumber", e.target.value)}
                  placeholder="As on insurance card"
                />
                {errors.policyNumber && <p className="mt-1 text-xs text-destructive">{errors.policyNumber}</p>}
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">Sum insured (₹)</label>
                <input
                  className={inputCls}
                  inputMode="numeric"
                  maxLength={9}
                  value={values.sumInsured as unknown as string}
                  onChange={(e) => setField("sumInsured", e.target.value.replace(/\D/g, "") as unknown as number)}
                  placeholder="e.g. 500000"
                />
                {errors.sumInsured && <p className="mt-1 text-xs text-destructive">{errors.sumInsured}</p>}
              </div>

              <div>
                <label className="text-sm font-medium text-foreground">Policy age (months)</label>
                <input
                  className={inputCls}
                  inputMode="numeric"
                  maxLength={4}
                  value={values.policyAgeMonths as unknown as string}
                  onChange={(e) => setField("policyAgeMonths", e.target.value.replace(/\D/g, "") as unknown as number)}
                  placeholder="e.g. 36"
                />
                {errors.policyAgeMonths && <p className="mt-1 text-xs text-destructive">{errors.policyAgeMonths}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-foreground">Preferred lens (IOL)</label>
                <select
                  className={inputCls}
                  value={values.lens}
                  onChange={(e) => setField("lens", e.target.value)}
                >
                  <option value="">Select lens</option>
                  {lensOptions.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
                {errors.lens && <p className="mt-1 text-xs text-destructive">{errors.lens}</p>}
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90 disabled:opacity-60 sm:w-auto"
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
              {submitting ? "Generating pre-check…" : "Generate pre-check response"}
            </button>
            <p className="mt-2 text-xs text-muted-foreground">
              We do not store policy details on this page — they are sent only when you tap WhatsApp.
            </p>
          </form>

          {/* Result panel */}
          <div className="lg:col-span-2">
            {!result ? (
              <div className="h-full rounded-2xl border border-dashed border-border bg-secondary/20 p-6 text-sm text-muted-foreground">
                <MessageCircle className="h-5 w-5 text-primary" />
                <p className="mt-3 font-medium text-foreground">Your pre-check response will appear here.</p>
                <p className="mt-1">Fill the form to see your eligibility summary and a one-tap WhatsApp follow-up.</p>
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                <div
                  className={
                    "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium " +
                    (result.check.status === "eligible"
                      ? "bg-emerald-500/10 text-emerald-700"
                      : result.check.status === "likely"
                      ? "bg-primary/10 text-primary"
                      : "bg-amber-500/10 text-amber-700")
                  }
                >
                  {result.check.status === "review" ? (
                    <AlertCircle className="h-3.5 w-3.5" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                  Pre-check complete
                </div>
                <h3 className="mt-3 text-lg font-semibold text-foreground">{result.check.title}</h3>
                <ul className="mt-3 space-y-2">
                  {result.check.reasons.map((r) => (
                    <li key={r} className="flex gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 rounded-lg border border-border bg-secondary/40 p-3 text-sm text-foreground">
                  <span className="font-medium">Next step: </span>{result.check.next}
                </div>
                <a
                  href={waLink ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send details on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="mt-2 w-full text-xs text-muted-foreground underline-offset-2 hover:underline"
                >
                  Edit details
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
