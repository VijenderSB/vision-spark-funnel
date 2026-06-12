import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Eye,
  ShieldCheck,
  Sparkles,
  Gift,
  Phone,
  CheckCircle2,
  XCircle,
  Cpu,
  Stethoscope,
  Hospital,
  HeartPulse,
  CircleDot,
  ChevronDown,
  Award,
  Users,
  Star,
  Quote,
  Building2,
} from "lucide-react";
import heroImg from "@/assets/hero-cataract.jpg";
import patientsImg from "@/assets/happy-patients.jpg";
import lensAsset from "@/assets/tecnis.jpg.asset.json";
const lensImg = lensAsset.url;
import asphericIol from "@/assets/aspheric-iol.png.asset.json";
import multifocalIol from "@/assets/multifocal-iol.png.asset.json";
import edofIol from "@/assets/edof-iol.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FREE Cataract Evaluation + Premium Lens Upgrade | Robotic Laser Surgery" },
      {
        name: "description",
        content:
          "Advanced Robotic Laser Cataract Surgery. FREE evaluation + FREE Premium Lens upgrade for eligible patients. Cash, Insurance Cashless, CGHS, ECHS, DGEHS, PSU & Corporate panels supported.",
      },
      { property: "og:title", content: "FREE Cataract Evaluation + Premium Lens Upgrade" },
      {
        property: "og:description",
        content:
          "Robotic Assisted MICS cataract surgery. Free evaluation, free premium lens upgrade, insurance & panel assistance.",
      },
    ],
  }),
  component: Index,
});

type FormState = {
  name: string;
  mobile: string;
  city: string;
  age: string;
  category: string;
};

const PAYMENT_OPTIONS = [
  "Cash",
  "Insurance",
  "CGHS",
  "ECHS",
  "DGEHS",
  "PSU",
  "Corporate",
];

function LeadForm({ id, ctaLabel }: { id: string; ctaLabel: string }) {
  const [form, setForm] = useState<FormState>({
    name: "",
    mobile: "",
    city: "",
    age: "",
    category: "Cash",
  });
  const [submitted, setSubmitted] = useState(false);

  const update = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || form.mobile.trim().length < 10) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-card p-8 text-center shadow-[var(--shadow-elevated)]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/10">
          <CheckCircle2 className="h-8 w-8 text-success" />
        </div>
        <h3 className="mt-4 text-2xl font-semibold text-foreground">
          Enquiry Received
        </h3>
        <p className="mt-2 text-muted-foreground">
          Thank you, {form.name}. Our Cataract Care Coordinator will call you on{" "}
          <span className="font-medium text-foreground">{form.mobile}</span> shortly to confirm
          your FREE evaluation slot and check your eligibility for the premium lens upgrade.
        </p>
      </div>
    );
  }

  return (
    <form
      id={id}
      onSubmit={onSubmit}
      className="rounded-2xl bg-card p-6 shadow-[var(--shadow-elevated)] ring-1 ring-border md:p-8"
    >
      <div className="mb-5 flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-gold-deep" />
        <p className="text-sm font-semibold uppercase tracking-wider text-gold-deep">
          Check Eligibility For Free Upgrade
        </p>
      </div>
      <div className="grid gap-4">
        <Field label="Full Name">
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/30"
            placeholder="Your name"
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Mobile Number">
            <input
              type="tel"
              required
              maxLength={10}
              pattern="[0-9]{10}"
              value={form.mobile}
              onChange={(e) => update("mobile", e.target.value.replace(/\D/g, ""))}
              className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/30"
              placeholder="10-digit mobile"
            />
          </Field>
          <Field label="City">
            <input
              type="text"
              required
              value={form.city}
              onChange={(e) => update("city", e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/30"
              placeholder="City"
            />
          </Field>
        </div>
        <Field label="Age">
          <input
            type="number"
            min={1}
            max={120}
            required
            value={form.age}
            onChange={(e) => update("age", e.target.value)}
            className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/30"
            placeholder="Age in years"
          />
        </Field>
        <Field label="Payment Category">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {PAYMENT_OPTIONS.map((opt) => {
              const active = form.category === opt;
              return (
                <button
                  type="button"
                  key={opt}
                  onClick={() => update("category", opt)}
                  className={
                    "rounded-lg border px-3 py-2 text-sm font-medium transition " +
                    (active
                      ? "border-primary bg-primary text-primary-foreground shadow-[var(--shadow-soft)]"
                      : "border-border bg-background text-foreground hover:border-primary/40 hover:bg-secondary")
                  }
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </Field>
        <button
          type="submit"
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--gradient-gold)] px-6 py-4 text-base font-semibold text-gold-foreground text-[oklch(0.22_0.05_200)] shadow-[var(--shadow-gold)] transition hover:brightness-105 active:brightness-95"
        >
          {ctaLabel}
        </button>
        <p className="text-center text-xs text-muted-foreground">
          🔒 Your details are confidential. No spam. Used only for cataract consultation.
        </p>
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      {children}
    </label>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/20 backdrop-blur">
      <CheckCircle2 className="h-3.5 w-3.5 text-gold" /> {children}
    </span>
  );
}

function SectionTitle({
  eyebrow,
  title,
  subtitle,
  light,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && (
        <p
          className={
            "text-xs font-semibold uppercase tracking-[0.18em] " +
            (light ? "text-gold" : "text-gold-deep")
          }
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={
          "mt-2 text-3xl font-semibold tracking-tight sm:text-4xl " +
          (light ? "text-white" : "text-foreground")
        }
      >
        {title}
      </h2>
      {subtitle && (
        <p className={"mt-3 text-base " + (light ? "text-white/80" : "text-muted-foreground")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-border bg-card shadow-[var(--shadow-soft)]">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className="text-base font-medium text-foreground">{q}</span>
        <ChevronDown
          className={"h-5 w-5 shrink-0 text-primary transition-transform " + (open ? "rotate-180" : "")}
        />
      </button>
      {open && <p className="px-5 pb-5 text-muted-foreground">{a}</p>}
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Eye className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold leading-tight text-foreground">DrishtiCare</p>
              <p className="text-[11px] leading-tight text-muted-foreground">
                Advanced Cataract Centre
              </p>
            </div>
          </div>
          <a
            href="#lead-form"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--gradient-gold)] px-4 py-2 text-sm font-semibold text-[oklch(0.22_0.05_200)] shadow-[var(--shadow-gold)] transition hover:brightness-105"
          >
            <Phone className="h-4 w-4" /> Free Evaluation
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <img
          src={heroImg}
          alt="Advanced robotic cataract surgery in progress"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-luminosity"
        />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 md:py-14 lg:grid-cols-2 lg:gap-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/20 backdrop-blur">
              <Cpu className="h-3.5 w-3.5 text-gold" /> Robotic Assisted MICS Technology
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              Remove Cataract With{" "}
              <span className="text-gold">Advanced Robotic Laser Surgery</span>
            </h1>
            <p className="mt-5 text-lg text-white/85">
              Get a <span className="font-semibold text-white">FREE Comprehensive Cataract Evaluation</span> +{" "}
              <span className="font-semibold text-white">FREE Premium Lens Upgrade*</span> — with{" "}
              <span className="font-semibold text-gold">no extra payment</span> for eligible patients.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <Pill>Cash</Pill>
              <Pill>Mediclaim Cashless</Pill>
              <Pill>CGHS</Pill>
              <Pill>ECHS</Pill>
              <Pill>DGEHS</Pill>
              <Pill>PSU &amp; Corporate</Pill>
            </div>

            <div className="mt-8 grid gap-3 rounded-2xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur sm:grid-cols-2">
              <p className="col-span-full text-xs font-semibold uppercase tracking-wider text-gold">
                Limited Period Benefits
              </p>
              {[
                "FREE Cataract Evaluation",
                "FREE Premium Lens Upgrade*",
                "FREE Dark Eye Glasses",
                "FREE 15 Days Eye Drops",
                "FREE 3 Months Follow-Up",
                "Insurance & Panel Assistance",
              ].map((b) => (
                <div key={b} className="flex items-start gap-2 text-sm text-white/90">
                  <Gift className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{b}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-6 text-white/80">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-gold" />
                <span className="text-sm">25,000+ Surgeries</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-gold" />
                <span className="text-sm">Top Surgeons</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-gold" />
                <span className="text-sm">All Panels</span>
              </div>
            </div>
          </div>

          <div id="lead-form" className="lg:pl-6">
            <LeadForm id="hero-form" ctaLabel="Check My Eligibility →" />
          </div>
        </div>
      </section>

      {/* SECTION 2 — Symptoms */}
      <section className="border-b border-border bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTitle
            eyebrow="Early Warning Signs"
            title="Are You Experiencing These Symptoms?"
            subtitle="If you notice any of these, you may be developing cataract. The good news — it can be permanently treated with a quick, safe and painless procedure."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Blurred Vision",
              "Difficulty Reading",
              "Night Driving Problems",
              "Increased Glare From Lights",
              "Frequent Spectacle Number Changes",
              "Colors Looking Dull",
              "Double Vision In One Eye",
            ].map((s) => (
              <div
                key={s}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-[var(--shadow-soft)]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                  <Eye className="h-5 w-5" />
                </div>
                <p className="font-medium text-foreground">{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — Old vs Modern */}
      <section className="bg-secondary/40 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTitle
            eyebrow="The Modern Difference"
            title="Why Thousands Are Choosing Advanced Cataract Surgery"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
              <p className="text-sm font-semibold uppercase tracking-wider text-destructive">
                Old Cataract Surgery
              </p>
              <ul className="mt-4 space-y-3">
                {[
                  "Large Incision",
                  "Longer Recovery",
                  "More Dependence On Glasses",
                  "Limited Lens Options",
                ].map((i) => (
                  <li key={i} className="flex items-start gap-2 text-foreground">
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary to-[oklch(0.32_0.08_200)] p-6 text-white shadow-[var(--shadow-elevated)]">
              <p className="text-sm font-semibold uppercase tracking-wider text-gold">
                Modern Cataract Surgery
              </p>
              <ul className="mt-4 space-y-3">
                {[
                  "Micro Incision Surgery",
                  "Faster Recovery",
                  "Better Precision",
                  "Premium Lens Options",
                  "Enhanced Visual Quality",
                ].map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — Technology */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTitle
            eyebrow="Technology"
            title="Choose The Technology That Suits You"
            subtitle="Two world-class options. Our specialists guide you to the right choice."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-7 shadow-[var(--shadow-soft)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary">
                <Stethoscope className="h-6 w-6" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Option 1
              </p>
              <h3 className="mt-1 text-2xl font-semibold text-foreground">
                MICS — Micro Incision Cataract Surgery
              </h3>
              <p className="mt-2 text-muted-foreground">
                Ultra advanced cataract surgery through incisions less than 2 mm.
              </p>
              <ul className="mt-5 space-y-2">
                {[
                  "Faster Healing",
                  "Minimal Discomfort",
                  "Better Wound Stability",
                  "Reduced Astigmatism",
                  "Faster Visual Recovery",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2 text-foreground">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-success" /> {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-gold/40 bg-card p-7 shadow-[var(--shadow-elevated)]">
              <div className="absolute right-4 top-4 rounded-full bg-[var(--gradient-gold)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[oklch(0.22_0.05_200)]">
                Most Advanced
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Cpu className="h-6 w-6" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-gold-deep">
                Option 2
              </p>
              <h3 className="mt-1 text-2xl font-semibold text-foreground">
                Robotic Assisted MICS
              </h3>
              <p className="mt-2 text-muted-foreground">
                The most advanced cataract surgery available today.
              </p>
              <ul className="mt-5 space-y-2">
                {[
                  "AI Guided Precision",
                  "Enhanced Accuracy",
                  "Greater Consistency",
                  "Reduced Human Variability",
                  "Superior Surgical Planning",
                  "Highest Safety Standards",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2 text-foreground">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-success" /> {b}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm font-semibold text-gold-deep">
                Nothing beyond Robotic Assisted MICS.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — Lens */}
      <section className="bg-secondary/40 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTitle
            eyebrow="Lens Options"
            title="Which Lens Is Right For You?"
            subtitle="Every patient is different. Our specialists help you choose the most suitable lens for your lifestyle."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Standard Aspheric Lens",
                sub: "Clear Distance Vision",
                image: asphericIol.url,
                points: [
                  "Excellent Visual Quality",
                  "Better Contrast",
                  "Affordable Option",
                  "Reading Glasses May Be Needed",
                ],
              },
              {
                title: "Multifocal / Trifocal Lens",
                sub: "Near + Intermediate + Distance",
                highlight: true,
                image: multifocalIol.url,
                points: [
                  "Reduced Dependence On Glasses",
                  "Reading, Mobile, Computer",
                  "Comfortable Driving",
                  "Lifestyle Freedom",
                ],
              },
              {
                title: "EDOF Lens",
                sub: "Extended Depth Of Focus",
                image: edofIol.url,
                points: [
                  "Excellent Distance Vision",
                  "Strong Intermediate Vision",
                  "Functional Near Vision",
                  "Minimal Halos",
                  "Premium Visual Quality",
                ],
              },
            ].map((c) => (
              <div
                key={c.title}
                className={
                  "relative rounded-2xl border bg-card p-6 shadow-[var(--shadow-soft)] " +
                  (c.highlight
                    ? "border-gold/50 ring-2 ring-gold/30 shadow-[var(--shadow-elevated)]"
                    : "border-border")
                }
              >
                {c.highlight && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[oklch(0.22_0.05_200)] shadow-md"
                    style={{ backgroundImage: "var(--gradient-gold)" }}
                  >
                    Most Popular
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <CircleDot className="h-6 w-6 text-primary" />
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{c.title}</h3>
                    <p className="text-sm text-muted-foreground">{c.sub}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-4">
                  <ul className="flex-1 space-y-2">
                    {c.points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm text-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 text-success" /> {p}
                      </li>
                    ))}
                  </ul>
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-secondary/60 ring-1 ring-border">
                    <img
                      src={c.image}
                      alt={`${c.title} intraocular lens`}
                      className="h-20 w-20 object-contain"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-8 rounded-2xl bg-card p-6 shadow-[var(--shadow-soft)] md:grid-cols-2 md:p-8">
            <img
              src={lensImg}
              alt="Premium intraocular lens close-up"
              loading="lazy"
              width={1280}
              height={960}
              className="h-64 w-full rounded-xl object-contain bg-secondary/40 md:h-full"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                Premium Lens Portfolio
              </p>
              <h3 className="mt-1 text-2xl font-semibold text-foreground">
                World-class IOLs we offer
              </h3>
              <p className="mt-2 text-muted-foreground">
                We work with the most trusted premium lens brands globally.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-2">
                {[
                  "TECNIS PureSee™",
                  "Clareon Vivity™",
                  "TECNIS Synergy™",
                  "TECNIS Synergy OptiBlue™",
                  "AcrySof IQ Vivity™",
                  "TECNIS Eyhance™",
                  "LuxSmart™",
                  "LuxGood™",
                ].map((b) => (
                  <div
                    key={b}
                    className="rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground"
                  >
                    {b}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — Payment categories */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTitle
            eyebrow="For Every Patient"
            title="We Support Every Payment Category"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: <HeartPulse className="h-6 w-6" />,
                title: "Cash Patients",
                lines: ["Flexible Packages", "EMI Available"],
              },
              {
                icon: <ShieldCheck className="h-6 w-6" />,
                title: "Mediclaim Insurance",
                lines: ["Cashless Facility", "Dedicated Insurance Desk"],
              },
              {
                icon: <Hospital className="h-6 w-6" />,
                title: "Government Panels",
                lines: ["CGHS · ECHS", "DGEHS · State Govt."],
              },
              {
                icon: <Award className="h-6 w-6" />,
                title: "PSU & Corporate",
                lines: ["Approved Programs", "Panel Assistance"],
              },
            ].map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  {c.icon}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{c.title}</h3>
                {c.lines.map((l) => (
                  <p key={l} className="text-sm text-muted-foreground">
                    {l}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 — Special Offer */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-3xl border border-gold/40 bg-white/5 p-8 backdrop-blur md:p-12">
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--gradient-gold)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[oklch(0.22_0.05_200)]">
                <Gift className="h-4 w-4" /> Special Offer
              </span>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                FREE Premium Lens Upgrade<span className="text-gold">*</span>
              </h2>
              <p className="mt-4 text-white/85">
                Eligible patients may receive a complimentary upgrade to a Multifocal / Premium
                Lens with <span className="font-semibold text-white">no additional payment</span>.
                Subject to clinical suitability and available programs.
              </p>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "FREE Cataract Evaluation",
                "FREE Eye Drops",
                "FREE Dark Glasses",
                "FREE 3 Months Follow-Up",
              ].map((b) => (
                <div
                  key={b}
                  className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-medium text-white ring-1 ring-white/20"
                >
                  <Gift className="h-4 w-4 text-gold" /> {b}
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <a
                href="#final-form"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--gradient-gold)] px-8 py-4 text-base font-semibold text-[oklch(0.22_0.05_200)] shadow-[var(--shadow-gold)] transition hover:brightness-105"
              >
                Check My FREE Upgrade Eligibility →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — Trust */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTitle eyebrow="Why Choose Us" title="Why Patients Trust Us" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <img
              src={patientsImg}
              alt="Happy patients after cataract surgery"
              loading="lazy"
              width={1280}
              height={960}
              className="h-full max-h-[480px] w-full rounded-2xl object-cover shadow-[var(--shadow-soft)]"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: <Stethoscope className="h-5 w-5" />, t: "Experienced Cataract Surgeons" },
                { icon: <Cpu className="h-5 w-5" />, t: "Advanced Robotic Technology" },
                { icon: <Hospital className="h-5 w-5" />, t: "Premium Surgical Infrastructure" },
                { icon: <ShieldCheck className="h-5 w-5" />, t: "Insurance & Govt. Panel Help" },
                { icon: <Phone className="h-5 w-5" />, t: "Dedicated Care Coordinator" },
                { icon: <Eye className="h-5 w-5" />, t: "Thousands Of Successful Surgeries" },
              ].map((c) => (
                <div
                  key={c.t}
                  className="flex items-start gap-3 rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    {c.icon}
                  </div>
                  <p className="pt-1.5 font-medium text-foreground">{c.t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 — Testimonials */}
      <section className="bg-secondary/40 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTitle
            eyebrow="Patient Stories"
            title="What Our Patients Say"
            subtitle="Real experiences from patients who trusted us with their vision."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Ramesh Gupta",
                location: "Retired Govt. Officer · CGHS",
                rating: 5,
                text: "I was worried about the cost, but the team handled my CGHS paperwork smoothly. The robotic surgery was quick and painless. I can now read the newspaper without glasses!",
              },
              {
                name: "Sunita Sharma",
                location: "Delhi · Insurance Cashless",
                rating: 5,
                text: "From the free evaluation to the final follow-up, everything was seamless. The cashless insurance process was hassle-free. I received a premium multifocal lens upgrade at no extra cost.",
              },
              {
                name: "Col. K.S. Rao",
                location: "Veteran · ECHS Panel",
                rating: 5,
                text: "As an ECHS beneficiary, I received excellent care and full panel support. The surgeon explained every step. My night driving vision has improved dramatically after the surgery.",
              },
            ].map((t) => (
              <div
                key={t.name}
                className="relative rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]"
              >
                <Quote className="h-8 w-8 text-primary/20" />
                <p className="mt-3 text-foreground leading-relaxed">{t.text}</p>
                <div className="mt-4 flex items-center gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <div className="mt-4 border-t border-border pt-4">
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 — Partnered Eye Hospitals */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTitle
            eyebrow="Our Network"
            title="Partnered Eye Hospitals"
            subtitle="Trusted multi-specialty eye hospitals with advanced surgical infrastructure."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "Healing Touch Eye Centre", slug: "healing-touch" },
              { name: "Tewari Eye Centre", slug: "tewari" },
              { name: "Khanna Eye Centre", slug: "khanna" },
              { name: "ASG Eye Hospitals", slug: null },
            ].map((h) => {
              const card = (
                <div className="flex h-full items-center gap-4 rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] transition hover:border-primary/40 hover:shadow-md">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <p className="text-base font-semibold text-foreground">{h.name}</p>
                </div>
              );
              return h.slug ? (
                <Link key={h.name} to="/centres/$slug" params={{ slug: h.slug }} className="block">
                  {card}
                </Link>
              ) : (
                <div key={h.name}>{card}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 11 — FAQ */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionTitle eyebrow="FAQ" title="Frequently Asked Questions" />
          <div className="mt-10 space-y-3">
            {[
              {
                q: "Is cataract surgery painful?",
                a: "No. Modern cataract surgery is virtually painless and completed under local anesthesia.",
              },
              { q: "How long does surgery take?", a: "Usually 10–20 minutes." },
              {
                q: "When can I resume normal activities?",
                a: "Most patients resume routine activities within a few days.",
              },
              { q: "Can cataract come back?", a: "No. Cataract does not return after surgery." },
              {
                q: "Can I get rid of glasses after surgery?",
                a: "Many patients significantly reduce dependence on glasses with Multifocal, Trifocal or EDOF lenses.",
              },
              {
                q: "Is cashless insurance available?",
                a: "Yes, subject to policy and hospital eligibility.",
              },
              {
                q: "Can CGHS / ECHS patients avail treatment?",
                a: "Yes. Eligible beneficiaries can avail treatment under approved guidelines.",
              },
            ].map((f) => (
              <FAQItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION */}
      <section className="relative overflow-hidden py-16 sm:py-24">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionTitle
              light
              eyebrow="Limited Slots Available Every Month"
              title="Check Your Eligibility For FREE Cataract Evaluation & Premium Lens Upgrade"
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "FREE Comprehensive Evaluation",
                "FREE Premium Lens Upgrade*",
                "Cashless Insurance Support",
                "CGHS · ECHS · DGEHS · PSU",
              ].map((b) => (
                <div
                  key={b}
                  className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-medium text-white ring-1 ring-white/20"
                >
                  <CheckCircle2 className="h-4 w-4 text-gold" /> {b}
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-white/70">
              *Subject to clinical suitability and approved programs.
            </p>
          </div>
          <div id="final-form">
            <LeadForm id="final-lead-form" ctaLabel="Book My FREE Cataract Assessment →" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Eye className="h-4 w-4" />
            </div>
            <span className="font-semibold text-foreground">DrishtiCare</span>
            <span>· Advanced Cataract Centre</span>
          </div>
          <p>© {new Date().getFullYear()} DrishtiCare. All rights reserved.</p>
        </div>
      </footer>

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 shadow-[var(--shadow-elevated)] backdrop-blur md:hidden">
        <a
          href="#lead-form"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--gradient-gold)] px-5 py-3 text-sm font-semibold text-[oklch(0.22_0.05_200)] shadow-[var(--shadow-gold)]"
        >
          <Sparkles className="h-4 w-4" /> Check FREE Upgrade Eligibility
        </a>
      </div>
    </div>
  );
}
