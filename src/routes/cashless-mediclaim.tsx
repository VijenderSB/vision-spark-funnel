import { createFileRoute } from "@tanstack/react-router";
import { MediclaimPreCheck } from "@/components/MediclaimPreCheck";
import { ShieldCheck, FileCheck2, Hospital, ClipboardCheck, PhoneCall, CheckCircle2, AlertCircle } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { PageBanner } from "@/components/PageBanner";
import bannerImage from "@/assets/banner-mediclaim.jpg";

export const Route = createFileRoute("/cashless-mediclaim")({
  head: () => pageMeta(
    "Cashless Mediclaim for Cataract Surgery",
    "Check cashless cataract surgery eligibility, Indian insurer information, required documents and the pre-authorisation process.",
    "/cashless-mediclaim",
  ),
  component: CashlessMediclaimPage,
});

const insurerGroups = [
  {
    title: "Standalone health insurers",
    description: "Companies focused primarily on health insurance products.",
    names: [
      "Aditya Birla Health Insurance",
      "Care Health Insurance",
      "Galaxy Health Insurance",
      "ManipalCigna Health Insurance",
      "Narayana Health Insurance",
      "Niva Bupa Health Insurance",
      "Star Health and Allied Insurance",
    ],
  },
  {
    title: "General insurers offering health cover",
    description: "General insurance companies with individual, family, group or specialised health policies.",
    names: [
      "Acko General Insurance",
      "Bajaj General Insurance",
      "Cholamandalam MS General Insurance",
      "Generali Central Insurance",
      "Go Digit General Insurance",
      "HDFC ERGO General Insurance",
      "ICICI Lombard General Insurance",
      "IFFCO-TOKIO General Insurance",
      "Liberty General Insurance",
      "Magma General Insurance",
      "National Insurance Company",
      "Navi General Insurance",
      "The New India Assurance Company",
      "The Oriental Insurance Company",
      "Raheja QBE General Insurance",
      "Reliance General Insurance",
      "Royal Sundaram General Insurance",
      "SBI General Insurance",
      "Shriram General Insurance",
      "Tata AIG General Insurance",
      "United India Insurance Company",
      "Universal Sompo General Insurance",
      "Zuno General Insurance",
      "Zurich Kotak General Insurance",
    ],
  },
  {
    title: "Government and institutional schemes",
    description: "Eligibility and hospital acceptance depend on beneficiary status and local empanelment.",
    names: [
      "Ayushman Bharat PM-JAY",
      "Central Government Health Scheme (CGHS)",
      "Ex-Servicemen Contributory Health Scheme (ECHS)",
      "Employees’ State Insurance Scheme (ESIS / ESIC)",
      "Railway and other PSU health schemes",
      "State government health assurance schemes",
    ],
  },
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
  { icon: PhoneCall, title: "Step 1 — Verify contacts and coverage", desc: "Use verified insurer and hospital contacts to check policy conditions and current network status. Do not post identity or policy documents publicly." },
  { icon: ClipboardCheck, title: "Step 2 — Check applicable limits", desc: "Confirm waiting periods, cataract and IOL limits, room entitlement, exclusions, co-pay and remaining cover." },
  { icon: FileCheck2, title: "Step 3 — Request pre-authorisation", desc: "The hospital submits required clinical documents and a written estimate through the insurer’s approved process." },
  { icon: Hospital, title: "Step 4 — Confirm written approval", desc: "Review the approved amount, conditions and patient-payable estimate. Approval timing varies and cashless payment is not guaranteed." },
  { icon: CheckCircle2, title: "Step 5 — Review the final bill", desc: "Check final insurer approval, exclusions and patient-payable items before settlement. Retain the itemised bill and supporting documents." },
];

function CashlessMediclaimPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <PageBanner image={bannerImage} alt="Cashless health insurance support for cataract care" maxWidth="max-w-5xl">
           <div className="inline-flex items-center gap-2 border-l-2 border-accent-on-dark bg-primary/40 px-3 py-1 text-xs font-medium text-primary-foreground/80">
            <ShieldCheck className="h-3.5 w-3.5 text-accent-on-dark" />
            Insurance information
          </div>
           <h1 className="mt-4 text-3xl font-semibold text-primary-foreground sm:text-5xl">
            Cashless Mediclaim for Cataract Surgery
          </h1>
          <p className="mt-4 max-w-2xl text-base text-primary-foreground/80 sm:text-lg">
            Understand policy conditions, documents and pre-authorisation. Only the insurer or scheme can confirm coverage; hospital network status requires current verification.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#precheck"
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90"
            >
              Coverage checklist
            </a>
            <a
              href="#precheck"
              className="rounded-lg border border-primary-foreground/30 bg-primary/30 px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/50"
            >
              Read policy checks
            </a>
          </div>
      </PageBanner>

      <MediclaimPreCheck />

      {/* Eligibility */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">Who is eligible?</h2>
        <p className="mt-3 text-muted-foreground">
          Cataract coverage varies by policy or scheme. Confirm all applicable conditions:
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            "You hold an active individual or family floater health policy.",
            "The cataract waiting period specified in your policy is completed.",
            "Cataract is medically advised by an ophthalmologist.",
            "The hospital and treating surgeon are currently eligible under your policy or scheme.",
            "Sum insured is sufficient to cover the chosen IOL and procedure.",
            "Government scheme acceptance and referral requirements are verified against current official lists.",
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
            Base surgery is not automatically covered. Confirm the written approved amount and an itemised estimate of all patient-payable charges before surgery.
          </p>
        </div>
      </section>

      {/* Approval Process */}
      <section className="border-t border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">Approval process</h2>
          <p className="mt-3 text-muted-foreground">Timing varies with the insurer, documents, clinical assessment and hospital process.</p>
          <ol className="mt-8 space-y-4">
            {steps.map((s, i) => (
               <li key={s.title} className="flex gap-4 border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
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

      {/* Insurers operating in India */}
      <section className="border-t border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Health insurance providers operating in India
          </h2>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            This directory covers standalone health insurers, general insurers offering medical cover, and major government schemes. It helps you identify your provider before requesting a cashless cataract pre-authorisation.
          </p>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {insurerGroups.map((group) => (
               <article key={group.title} className="border-t-4 border-primary bg-card p-6 shadow-[var(--shadow-soft)]">
                <h3 className="text-lg font-semibold text-foreground">{group.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{group.description}</p>
                <ul className="mt-5 space-y-2.5">
                  {group.names.map((name) => (
                    <li key={name} className="flex items-start gap-2 text-sm text-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-border bg-background p-5 text-sm leading-relaxed text-muted-foreground">
            <p className="font-semibold text-foreground">Important coverage note</p>
            <p className="mt-1">
              Listing an insurer or scheme does not guarantee cashless service at every centre. Hospital network status, TPA assignment, waiting periods, cataract sub-limits, co-pay, room eligibility, lens category and pre-authorisation rules vary by policy and may change. Confirm benefits directly with your insurer or scheme before admission.
            </p>
            <p className="mt-2">
              This is an informational list, not a verified exhaustive register or hospital tie-up list. Confirm current legal names, registration and products with IRDAI and the insurer.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="rounded-3xl border border-border bg-gradient-to-br from-primary/10 to-background p-8 sm:p-10">
          <h3 className="text-2xl font-semibold tracking-tight text-foreground">Not sure if you are covered?</h3>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Contact your insurer or scheme and the hospital through verified secure channels to confirm limits, exclusions and written approval.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="#precheck"
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90"
            >
              Coverage checklist
            </a>
            <a
              href="#precheck"
              className="rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-secondary"
            >
              Read policy checks
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
