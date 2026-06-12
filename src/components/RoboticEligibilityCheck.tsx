import { useMemo, useState } from "react";
import {
  ScanEye,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Calendar,
  Stethoscope,
  Wallet,
  ArrowRight,
  MessageCircle,
  Loader2,
} from "lucide-react";

const WHATSAPP_NUMBER = "919999999999";

const cityOptions = [
  "Delhi",
  "Noida",
  "Gurugram",
  "Ghaziabad",
  "Faridabad",
  "Greater Noida",
  "Other",
];

const diagnosisOptions = [
  { value: "confirmed", label: "Cataract confirmed by a doctor" },
  { value: "suspected", label: "I suspect I have cataract" },
  { value: "not-sure", label: "Not sure — I need evaluation" },
  { value: "other", label: "Other eye condition" },
];

const paymentOptions = [
  { value: "cash", label: "Cash / Self-pay" },
  { value: "insurance", label: "Private Insurance" },
  { value: "cghs", label: "CGHS" },
  { value: "echs", label: "ECHS" },
  { value: "dgehs", label: "DGEHS" },
  { value: "psu", label: "PSU / Corporate" },
];

type Result = {
  status: "eligible" | "likely" | "review" | "unlikely";
  title: string;
  reasons: string[];
  lensUpgrade: {
    status: "likely" | "verify" | "evaluation" | "not-currently-eligible";
    title: string;
    detail: string;
  };
  next: string;
};

function evaluate(age: number, city: string, diagnosis: string, payment: string): Result {
  const reasons: string[] = [];
  const hasConfirmedCataract = diagnosis === "confirmed";
  const needsDiagnosis = diagnosis === "suspected" || diagnosis === "not-sure";
  const panelPayment = payment === "cghs" || payment === "echs" || payment === "dgehs" || payment === "psu";
  const lensUpgrade: Result["lensUpgrade"] =
    diagnosis === "other"
      ? {
          status: "not-currently-eligible",
          title: "Premium lens upgrade is not currently indicated",
          detail: "The FREE premium lens upgrade applies to eligible cataract surgery patients. A specialist must first confirm that cataract surgery is appropriate for your condition.",
        }
      : needsDiagnosis
        ? {
            status: "evaluation",
            title: "Diagnosis needed before upgrade eligibility",
            detail: "Complete the FREE cataract evaluation first. If cataract surgery is advised, the team will then check your clinical suitability and payment-category offer eligibility.",
          }
        : payment === "cash"
          ? {
              status: "likely",
              title: "Likely eligible for a FREE premium lens upgrade",
              detail: "With a confirmed cataract and self-pay category, you can be considered for the promotional upgrade, subject to eye measurements, surgeon recommendation, and current offer terms.",
            }
          : payment === "insurance"
            ? {
                status: "verify",
                title: "FREE upgrade eligibility requires policy verification",
                detail: "Your cataract diagnosis supports clinical consideration. The cashless team will check insurer approval, package exclusions, and current promotional eligibility before confirming the upgrade at no extra cost.",
              }
            : panelPayment
              ? {
                  status: "verify",
                  title: "FREE upgrade eligibility requires panel verification",
                  detail: `Your confirmed cataract supports clinical consideration. The team will verify ${paymentOptions.find((p) => p.value === payment)?.label ?? "your panel"} package rules, authorisation, and current offer terms before confirming a no-cost premium lens upgrade.`,
                }
              : {
                  status: "evaluation",
                  title: "Premium lens upgrade eligibility needs review",
                  detail: "The care team will review your diagnosis, eye measurements, and payment category before confirming the FREE upgrade.",
                };

  // Diagnosis logic
  if (diagnosis === "confirmed") {
    reasons.push("Confirmed cataract diagnosis makes you a strong candidate for robotic laser surgery.");
  } else if (diagnosis === "suspected") {
    reasons.push("Suspected cataract — a comprehensive evaluation will confirm suitability for robotic laser surgery.");
  } else if (diagnosis === "not-sure") {
    reasons.push("Unsure about diagnosis — our FREE evaluation will determine if you have cataract and your candidacy.");
  } else {
    reasons.push("Other eye condition — our specialists will evaluate if robotic laser cataract surgery is appropriate.");
  }

  // Age logic
  if (age >= 50) {
    reasons.push(`${age} years is the typical age range where cataract surgery — including robotic laser — delivers excellent outcomes.`);
  } else if (age >= 40) {
    reasons.push(`${age} years — early cataract can be treated with robotic laser if vision is impacted.`);
  } else if (age >= 18) {
    reasons.push(`${age} years is younger than typical cataract patients; our surgeon will assess if intervention is needed.`);
  } else {
    reasons.push("Age under 18 — robotic laser cataract surgery is generally not performed on minors.");
  }

  // City logic
  const servedCities = ["Delhi", "Noida", "Gurugram", "Ghaziabad", "Faridabad", "Greater Noida"];
  if (servedCities.includes(city)) {
    reasons.push(`${city} is in our NCR network — robotic laser surgery and FREE evaluation are available.`);
  } else {
    reasons.push(`For ${city}, our care team will connect you to the nearest partnered centre or arrange a consultation.`);
  }

  // Payment / coverage logic
  const payLabel = paymentOptions.find((p) => p.value === payment)?.label ?? payment;
  if (payment === "cash") {
    reasons.push("Cash / self-pay patients get priority scheduling and access to the full range of premium IOL upgrades.");
  } else if (payment === "insurance") {
    reasons.push("Private insurance patients: our cashless team verifies your policy and pre-approves robotic laser coverage before surgery.");
  } else if (payment === "cghs" || payment === "echs" || payment === "dgehs") {
    reasons.push(`${payLabel} patients are welcome — we handle empanelment paperwork and pre-authorisation for robotic laser cataract surgery.`);
  } else if (payment === "psu") {
    reasons.push("PSU / Corporate beneficiaries may be eligible for subsidised or cashless robotic laser surgery under tie-up panels.");
  }

  // Overall status
  if (diagnosis === "other" || age < 18) {
    return {
      status: "unlikely",
      title: "Specialist consultation recommended",
      reasons,
      lensUpgrade,
      next: "Our surgeon will review your case and advise the best treatment path. Call or WhatsApp us to schedule.",
    };
  }

  if (diagnosis === "confirmed" && age >= 40 && servedCities.includes(city)) {
    return {
      status: "eligible",
      title: "You appear to be an excellent candidate",
      reasons,
      lensUpgrade,
      next: "Book your FREE evaluation + robotic laser consultation this week. Slots fill quickly.",
    };
  }

  if ((diagnosis === "confirmed" || diagnosis === "suspected") && age >= 40) {
    return {
      status: "likely",
      title: "Likely candidate — evaluation needed",
      reasons,
      lensUpgrade,
      next: "Schedule a FREE comprehensive cataract evaluation to confirm your candidacy for robotic laser surgery.",
    };
  }

  return {
    status: "review",
    title: "Free evaluation recommended",
    reasons,
    lensUpgrade,
    next: "Our cataract care coordinator will assess your details and guide you on the next steps.",
  };
}

function buildWhatsAppMessage(age: number, city: string, diagnosis: string, payment: string, result: Result) {
  const diagLabel = diagnosisOptions.find((d) => d.value === diagnosis)?.label ?? diagnosis;
  const payLabel = paymentOptions.find((p) => p.value === payment)?.label ?? payment;
  const lines = [
    "Hi Cataract Upgrade team, I checked my robotic laser eligibility on your website.",
    "",
    `Age: ${age}`,
    `City: ${city}`,
    `Diagnosis: ${diagLabel}`,
    `Payment / Coverage: ${payLabel}`,
    `Result: ${result.title}`,
    `FREE Premium Lens Upgrade: ${result.lensUpgrade.title}`,
    "",
    "Please confirm my robotic surgery candidacy, FREE premium lens upgrade eligibility, and help me book a FREE evaluation.",
  ];
  return lines.join("\n");
}

export function RoboticEligibilityCheck() {
  const [age, setAge] = useState("");
  const [city, setCity] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [payment, setPayment] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const waLink = useMemo(() => {
    if (!result) return null;
    const text = buildWhatsAppMessage(Number(age), city, diagnosis, payment, result);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }, [result, age, city, diagnosis, payment]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const fieldErrors: Record<string, string> = {};
    const ageNum = Number(age);

    if (!age || Number.isNaN(ageNum) || ageNum < 1 || ageNum > 110) {
      fieldErrors.age = "Enter a valid age between 1 and 110";
    }
    if (!city) fieldErrors.city = "Select your city";
    if (!diagnosis) fieldErrors.diagnosis = "Select your diagnosis status";
    if (!payment) fieldErrors.payment = "Select your payment category";

    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      setResult(null);
      return;
    }

    setErrors({});
    setChecking(true);
    setTimeout(() => {
      setResult(evaluate(ageNum, city, diagnosis, payment));
      setChecking(false);
    }, 400);
  }

  function reset() {
    setResult(null);
    setAge("");
    setCity("");
    setDiagnosis("");
    setPayment("");
    setErrors({});
  }

  const inputBase =
    "mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40:40";

  return (
    <section id="eligibility" className="border-t border-border/60 bg-secondary/30">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <ScanEye className="h-5 w-5" />
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Am I a candidate for robotic laser surgery?
          </h2>
        </div>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Answer four quick questions and get an instant eligibility assessment for
          robotic laser-assisted cataract surgery — plus a one-tap WhatsApp follow-up.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          {/* Form */}
          <form onSubmit={onSubmit} className="lg:col-span-3 rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Age */}
              <div>
                <label className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                  <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                  Your age
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={3}
                  value={age}
                  onChange={(e) => {
                    setAge(e.target.value.replace(/\D/g, ""));
                    if (errors.age) setErrors((p) => ({ ...p, age: "" }));
                  }}
                  placeholder="e.g. 62"
                  className={inputBase}
                />
                {errors.age && <p className="mt-1 text-xs text-destructive">{errors.age}</p>}
              </div>

              {/* City */}
              <div>
                <label className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                  <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                  City
                </label>
                <select
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    if (errors.city) setErrors((p) => ({ ...p, city: "" }));
                  }}
                  className={inputBase}
                >
                  <option value="">Select city</option>
                  {cityOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {errors.city && <p className="mt-1 text-xs text-destructive">{errors.city}</p>}
              </div>

              {/* Diagnosis */}
              <div className="sm:col-span-2">
                <label className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                  <Stethoscope className="h-3.5 w-3.5 text-muted-foreground" />
                  Diagnosis status
                </label>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {diagnosisOptions.map((opt) => {
                    const active = diagnosis === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setDiagnosis(opt.value);
                          if (errors.diagnosis) setErrors((p) => ({ ...p, diagnosis: "" }));
                        }}
                        className={
                          "flex items-start gap-2 rounded-lg border px-3 py-2.5 text-left text-sm transition " +
                          (active
                            ? "border-primary bg-primary/5 text-foreground ring-1 ring-primary/30"
                            : "border-border bg-background text-muted-foreground hover:bg-secondary/50")
                        }
                      >
                        <div
                          className={
                            "mt-0.5 h-4 w-4 shrink-0 rounded-full border " +
                            (active
                              ? "border-primary bg-primary"
                              : "border-muted-foreground/40 bg-transparent")
                          }
                        >
                          {active && <div className="mx-auto mt-1 h-1.5 w-1.5 rounded-full bg-primary-foreground" />}
                        </div>
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                {errors.diagnosis && <p className="mt-1 text-xs text-destructive">{errors.diagnosis}</p>}
              </div>

              {/* Payment / Coverage */}
              <div className="sm:col-span-2">
                <label className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                  <Wallet className="h-3.5 w-3.5 text-muted-foreground" />
                  Payment / Coverage category
                </label>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {paymentOptions.map((opt) => {
                    const active = payment === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setPayment(opt.value);
                          if (errors.payment) setErrors((p) => ({ ...p, payment: "" }));
                        }}
                        className={
                          "flex items-start gap-2 rounded-lg border px-3 py-2.5 text-left text-sm transition " +
                          (active
                            ? "border-primary bg-primary/5 text-foreground ring-1 ring-primary/30"
                            : "border-border bg-background text-muted-foreground hover:bg-secondary/50")
                        }
                      >
                        <div
                          className={
                            "mt-0.5 h-4 w-4 shrink-0 rounded-full border " +
                            (active
                              ? "border-primary bg-primary"
                              : "border-muted-foreground/40 bg-transparent")
                          }
                        >
                          {active && <div className="mx-auto mt-1 h-1.5 w-1.5 rounded-full bg-primary-foreground" />}
                        </div>
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                {errors.payment && <p className="mt-1 text-xs text-destructive">{errors.payment}</p>}
              </div>
            </div>

            <button
              type="submit"
              disabled={checking}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90 disabled:opacity-60 sm:w-auto"
            >
              {checking ? <Loader2 className="h-4 w-4 animate-spin" /> : <ScanEye className="h-4 w-4" />}
              {checking ? "Checking…" : "Check my eligibility"}
            </button>
            <p className="mt-2 text-xs text-muted-foreground">
              No personal medical data is stored — it is sent only when you choose to follow up on WhatsApp.
            </p>
          </form>

          {/* Result panel */}
          <div className="lg:col-span-2">
            {!result ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-secondary/20 p-6 text-center text-sm text-muted-foreground">
                <ScanEye className="h-8 w-8 text-primary/60" />
                <p className="mt-3 font-medium text-foreground">Your eligibility result will appear here</p>
                <p className="mt-1">Fill the four questions to see if robotic laser surgery is right for you.</p>
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                <div
                  className={
                    "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium " +
                    (result.status === "eligible"
                      ? "bg-emerald-500/10 text-emerald-700"
                      : result.status === "likely"
                      ? "bg-primary/10 text-primary"
                      : result.status === "review"
                      ? "bg-amber-500/10 text-amber-700"
                      : "bg-destructive/10 text-destructive")
                  }
                >
                  {result.status === "eligible" || result.status === "likely" ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <AlertCircle className="h-3.5 w-3.5" />
                  )}
                  {result.status === "eligible"
                    ? "Excellent candidate"
                    : result.status === "likely"
                    ? "Likely candidate"
                    : result.status === "review"
                    ? "Evaluation recommended"
                    : "Consultation needed"}
                </div>

                <h3 className="mt-3 text-lg font-semibold text-foreground">{result.title}</h3>
                <ul className="mt-3 space-y-2">
                  {result.reasons.map((r, i) => (
                    <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 rounded-lg border border-primary/30 bg-primary/5 p-3">
                  <div className="flex items-start gap-2">
                    {result.lensUpgrade.status === "likely" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    )}
                    <div>
                      <p className="text-sm font-semibold text-foreground">{result.lensUpgrade.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{result.lensUpgrade.detail}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-lg border border-border bg-secondary/40 p-3 text-sm text-foreground">
                  <span className="font-medium">Next step: </span>
                  {result.next}
                </div>

                <div className="mt-5 flex flex-col gap-2">
                  <a
                    href={waLink ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send details on WhatsApp
                  </a>
                  <a
                    href="tel:+919999999999"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-secondary"
                  >
                    Call to book evaluation
                  </a>
                  <button
                    type="button"
                    onClick={reset}
                    className="w-full text-xs text-muted-foreground underline-offset-2 hover:underline"
                  >
                    Check again
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
