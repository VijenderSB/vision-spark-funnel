import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { MediclaimPreCheck } from "@/components/MediclaimPreCheck";
import { ShieldCheck, FileCheck2, Hospital, ClipboardCheck, PhoneCall, CheckCircle2, AlertCircle } from "lucide-react";

export const Route = createFileRoute("/cashless-mediclaim")({
  head: () => ({
    meta: [
      { title: "Cashless Mediclaim for Cataract Surgery — Cataract Upgrade" },
      {
        name: "description",
        content:
          "Check eligibility and understand the cashless mediclaim approval process for premium cataract surgery. Network insurers, documents required, and step-by-step approval timeline.",
      },
      { property: "og:title", content: "Cashless Mediclaim for Cataract Surgery — Cataract Upgrade" },
      {
        property: "og:description",
        content:
          "Eligibility, required documents, and the step-by-step cashless approval process for premium cataract surgery.",
      },
    ],
  }),
  component: CashlessMediclaimPage,
});

const insurers = [
  "Star Health", "HDFC ERGO", "ICICI Lombard", "Bajaj Allianz", "Niva Bupa",
  "Care Health", "Tata AIG", "New India Assurance", "Oriental Insurance",
  "United India", "National Insurance", "Aditya Birla Health", "ManipalCigna", "Reliance General",
  "CGHS", "ECHS", "ESIC", "Ayushman Bharat (PMJAY)",
];

const documents = [
  "Health insurance card (TPA / insurer)",
  "Government photo ID (Aadhaar / PAN / Voter ID)",
  "Doctor's prescription advising cataract surgery",
  "Recent eye investigation reports (Biometry, OCT, etc.)",
  "Past medical history & ongoing medication list",
  "Filled & signed pre-authorisation form",
];

const steps = [
  { icon: PhoneCall, title: "Step 1 — Share Policy Details", desc: "Send a photo of your insurance card and ID proof to our coordinator. We confirm your network hospital tie-up within minutes." },
  { icon: ClipboardCheck, title: "Step 2 — Eligibility Check", desc: "We verify sum insured, sub-limits on cataract, room rent caps, and any waiting period or co-pay applicable on your policy." },
  { icon: FileCheck2, title: "Step 3 — Pre-Authorisation Request", desc: "Our insurance desk submits the pre-auth form with the surgeon's note, investigations and cost estimate to your TPA." },
  { icon: Hospital, title: "Step 4 — Approval & Surgery", desc: "TPA approval is typically received in 4–24 hours. You walk in on the scheduled date — no upfront hospital bill payment for covered amount." },
  { icon: CheckCircle2, title: "Step 5 — Discharge & Final Settlement", desc: "Final bill is settled directly between hospital and insurer. You pay only non-payables (premium lens upgrade, consumables not covered)." },
];

function CashlessMediclaimPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="border-b border-border/60 bg-gradient-to-b from-secondary/40 to-background">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
            Cashless Mediclaim Desk
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Cashless Mediclaim for Cataract Surgery
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Get your cataract surgery approved under cashless mediclaim at our network hospitals.
            Our dedicated insurance desk handles paperwork, follow-up and approval — so you focus only on your vision.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#precheck"
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90"
            >
              Check My Eligibility
            </a>
            <a
              href="tel:+919999999999"
              className="rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-secondary"
            >
              Talk to Insurance Desk
            </a>
          </div>
        </div>
      </section>

      <MediclaimPreCheck />

      {/* Eligibility */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">Who is eligible?</h2>
        <p className="mt-3 text-muted-foreground">
          Most health insurance policies in India cover cataract surgery. You are typically eligible if:
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            "You hold an active individual or family floater health policy.",
            "The 24-month waiting period for cataract is completed (varies by insurer).",
            "Cataract is medically advised by an ophthalmologist.",
            "Your hospital is in the insurer's cashless network — all our centres are empanelled with leading TPAs.",
            "Sum insured is sufficient to cover the chosen IOL and procedure.",
            "Government schemes — CGHS, ECHS, ESIC, Ayushman Bharat — accepted at select centres.",
          ].map((item) => (
            <li key={item} className="flex gap-2 rounded-xl border border-border bg-card p-4 text-sm text-foreground">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-foreground">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <p>
            <span className="font-medium">Note:</span> Premium IOL upgrades (Trifocal, EDOF, Toric) may have sub-limits.
            The base surgery is covered; the upgrade cost above policy cap is payable by the patient. Our team gives you a clear estimate before surgery.
          </p>
        </div>
      </section>

      {/* Approval Process */}
      <section className="border-t border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">Approval process</h2>
          <p className="mt-3 text-muted-foreground">From first call to discharge — typically 1 to 3 days.</p>
          <ol className="mt-8 space-y-4">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-2xl border border-border bg-card p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <s.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{s.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Documents */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">Documents required</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {documents.map((d) => (
            <li key={d} className="flex gap-2 rounded-xl border border-border bg-card p-4 text-sm text-foreground">
              <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              {d}
            </li>
          ))}
        </ul>
      </section>

      {/* Network Insurers */}
      <section className="border-t border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">Network insurers & TPAs</h2>
          <p className="mt-3 text-muted-foreground">
            We process cashless claims with all major insurers and government schemes.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {insurers.map((n) => (
              <span
                key={n}
                className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground"
              >
                {n}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="rounded-3xl border border-border bg-gradient-to-br from-primary/10 to-background p-8 sm:p-10">
          <h3 className="text-2xl font-semibold tracking-tight text-foreground">Not sure if you are covered?</h3>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Share your policy details and we will confirm eligibility, sub-limits and out-of-pocket cost — usually within the same day.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="#precheck"
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90"
            >
              Check My Eligibility
            </a>
            <a
              href="tel:+919999999999"
              className="rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-secondary"
            >
              Call Insurance Desk
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
