import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Glasses,
  Eye,
  Focus,
  ScanEye,
  Gem,
  CheckCircle2,
  ArrowRight,
  CircleDot,
  Crosshair,
  Infinity,
} from "lucide-react";

export const Route = createFileRoute("/lens-options")({
  head: () => ({
    meta: [
      {
        title: "Lens (IOL) Options for Cataract Surgery — Cataract Upgrade",
      },
      {
        name: "description",
        content:
          "Compare Monofocal, Multifocal, Trifocal, EDOF and Toric intraocular lenses. Learn which premium IOL suits your vision goals and check eligibility for a free premium lens upgrade.",
      },
      {
        property: "og:title",
        content: "Lens (IOL) Options for Cataract Surgery — Cataract Upgrade",
      },
      {
        property: "og:description",
        content:
          "Compare premium intraocular lenses and find out if you qualify for a free IOL upgrade.",
      },
    ],
  }),
  component: LensOptionsPage,
});

const lensTypes = [
  {
    id: "monofocal",
    name: "Monofocal",
    icon: CircleDot,
    tagline: "Clear vision at one distance — best for distance or near.",
    description:
      "A monofocal IOL gives you excellent clarity at a single focal point. Most patients choose distance vision and use reading glasses for close-up tasks. It is the standard lens covered by insurance and government schemes.",
    bestFor: [
      "Patients happy with reading glasses after surgery",
      "Those on tight budgets or covered by basic insurance",
      "People with very high astigmatism needing simplicity",
    ],
    tradeOffs: [
      "Reading glasses required for near work",
      "No intermediate (computer) focus without additional power",
    ],
  },
  {
    id: "multifocal",
    name: "Multifocal",
    icon: ScanEye,
    tagline: "Reduced dependence on glasses for near and distance.",
    description:
      "Multifocal IOLs split light into multiple focal points, giving you useful vision at both near and distance. They reduce your reliance on spectacles for everyday tasks like driving and reading.",
    bestFor: [
      "Active lifestyles needing near + distance vision",
      "Patients who want to minimise spectacle use",
      "Those with healthy retinas and no significant eye disease",
    ],
    tradeOffs: [
      "Possible halos or glare around lights at night",
      "Slightly reduced contrast sensitivity vs monofocal",
      "Not ideal for patients with macular issues",
    ],
  },
  {
    id: "trifocal",
    name: "Trifocal",
    icon: Eye,
    tagline: "Near, intermediate and distance — all in one lens.",
    description:
      "Trifocal lenses add a third focal point for intermediate vision (computers, dashboards, kitchen work), on top of near and distance. This is the closest modern technology comes to restoring natural youthful vision across all ranges.",
    bestFor: [
      "Professionals spending long hours on computers",
      "Patients wanting the most spectacle-free experience",
      "Active drivers who also read and use smartphones frequently",
    ],
    tradeOffs: [
      "Premium cost — may have partial insurance sub-limits",
      "Small chance of night-time halos; most adapt within weeks",
    ],
  },
  {
    id: "edof",
    name: "EDOF",
    icon: Infinity,
    tagline: "Extended Depth of Focus — seamless range of vision.",
    description:
      "EDOF (Extended Depth of Focus) lenses elongate the focal range rather than splitting it into discrete points. The result is a smooth transition from distance to intermediate with fewer optical side effects like halos.",
    bestFor: [
      "Patients sensitive to glare and halos (night drivers)",
      "Those wanting excellent distance + intermediate clarity",
      "People with early macular changes where multifocal may be risky",
    ],
    tradeOffs: [
      "Reading glasses may still be needed for very fine print",
      "Premium price tier, though often partially covered",
    ],
  },
  {
    id: "toric",
    name: "Toric",
    icon: Crosshair,
    tagline: "Corrects corneal astigmatism for sharper, distortion-free vision.",
    description:
      "Toric IOLs are monofocal or premium lenses with built-in astigmatism correction. If you have significant corneal astigmatism, a standard lens will leave blurred or distorted vision even after cataract removal.",
    bestFor: [
      "Patients with >0.75 diopters of corneal astigmatism",
      "Anyone wanting the sharpest possible distance vision",
      "Can be combined with Multifocal, Trifocal or EDOF platforms",
    ],
    tradeOffs: [
      "Requires precise axis alignment during surgery",
      "Rotation after implantation can reduce effect; enhancement possible",
    ],
  },
];

const eligibilityCriteria = [
  {
    title: "Early Booking Incentive",
    desc: "Book your cataract evaluation and surgery within 14 days of your first consultation call.",
  },
  {
    title: "Bilateral Surgery Package",
    desc: "Undergo cataract surgery on both eyes under our bundled package — the second eye premium upgrade is complimentary.",
  },
  {
    title: "Cashless Insurance Patients",
    desc: "If your policy covers cataract but caps the IOL amount, we waive the premium upgrade gap for select multifocal and EDOF lenses.",
  },
  {
    title: "Corporate / PSU Panel",
    desc: "Employees of empanelled corporate and PSU health panels are eligible for a free trifocal or EDOF upgrade at participating centres.",
  },
  {
    title: "Senior Citizen Priority",
    desc: "Patients aged 65+ booking on weekdays (Mon–Thu) receive a complimentary monofocal-to-multifocal upgrade.",
  },
  {
    title: "Referral Reward",
    desc: "Refer a family member who completes surgery — both you and the referred patient get a free premium lens upgrade on your next or current procedure.",
  },
];

function LensOptionsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="border-b border-border/60 bg-gradient-to-b from-secondary/40 to-background">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <Glasses className="h-3.5 w-3.5 text-primary" />
            Premium Intraocular Lenses
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Lens (IOL) Options for Cataract Surgery
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Choosing the right intraocular lens is as important as the surgery itself.
            Understand the differences between monofocal, multifocal, trifocal, EDOF and toric lenses — and find out if you qualify for a free premium upgrade.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#upgrade"
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90"
            >
              Check Free Upgrade Eligibility
            </a>
            <Link
              to="/cashless-mediclaim"
              className="rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-secondary"
            >
              Insurance Coverage
            </Link>
          </div>
        </div>
      </section>

      {/* Lens Types */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Compare lens types
        </h2>
        <p className="mt-3 text-muted-foreground">
          Each IOL technology trades off focal range, side effects and cost. Here is how they compare.
        </p>

        <div className="mt-8 space-y-6">
          {lensTypes.map((lens) => (
            <div
              key={lens.id}
              id={lens.id}
              className="rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <lens.icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">
                    {lens.name} IOL
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary">
                    {lens.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {lens.description}
                  </p>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
                        Best for
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {lens.bestFor.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
                        Trade-offs
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {lens.tradeOffs.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <Focus className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Summary Table */}
      <section className="border-t border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            At-a-glance comparison
          </h2>
          <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary/50">
                    <th className="px-4 py-3 font-semibold text-foreground sm:px-6">
                      Feature
                    </th>
                    <th className="px-4 py-3 font-semibold text-foreground sm:px-6">
                      Monofocal
                    </th>
                    <th className="px-4 py-3 font-semibold text-foreground sm:px-6">
                      Multifocal
                    </th>
                    <th className="px-4 py-3 font-semibold text-foreground sm:px-6">
                      Trifocal
                    </th>
                    <th className="px-4 py-3 font-semibold text-foreground sm:px-6">
                      EDOF
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    [
                      "Distance vision",
                      "Excellent",
                      "Excellent",
                      "Excellent",
                      "Excellent",
                    ],
                    [
                      "Intermediate (PC)",
                      "Limited",
                      "Moderate",
                      "Excellent",
                      "Excellent",
                    ],
                    [
                      "Near (reading)",
                      "Requires glasses",
                      "Good",
                      "Excellent",
                      "Moderate",
                    ],
                    [
                      "Night driving",
                      "Excellent",
                      "Good*",
                      "Good*",
                      "Excellent",
                    ],
                    [
                      "Halos / glare",
                      "Minimal",
                      "Possible",
                      "Possible",
                      "Minimal",
                    ],
                    [
                      "Insurance cover",
                      "Full",
                      "Partial / capped",
                      "Partial / capped",
                      "Partial / capped",
                    ],
                  ].map((row, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-border last:border-b-0"
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3 sm:px-6 ${
                            cIdx === 0
                              ? "font-medium text-foreground"
                              : "text-muted-foreground"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="px-4 py-3 text-xs text-muted-foreground sm:px-6">
              * Most patients adapt within a few weeks; night-driving caution is advised initially.
            </p>
          </div>
        </div>
      </section>

      {/* Free Premium Lens Upgrade */}
      <section id="upgrade" className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/10 text-gold-deep">
            <Gem className="h-5 w-5" />
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Free Premium Lens Upgrade
          </h2>
        </div>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          We believe advanced vision should not be limited by budget. Eligible patients can receive a complimentary upgrade from a standard monofocal to a premium multifocal, EDOF or trifocal lens.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {eligibilityCriteria.map((c) => (
            <div
              key={c.title}
              className="rounded-xl border border-border bg-card p-5"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                <p className="text-sm font-semibold text-foreground">
                  {c.title}
                </p>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-gold/30 bg-gold/10 p-4 text-sm text-foreground">
          <p className="font-medium">How it works</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
            <li>
              Schedule your evaluation and mention "Premium Upgrade Inquiry".
            </li>
            <li>
              Our counsellor checks your eligibility against the criteria above.
            </li>
            <li>
              If eligible, the upgrade is applied to your surgery quote — no hidden charges.
            </li>
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="rounded-3xl border border-border bg-gradient-to-br from-primary/10 to-background p-8 sm:p-10">
            <h3 className="text-2xl font-semibold tracking-tight text-foreground">
              Not sure which lens is right for you?
            </h3>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Our cataract counsellors will review your prescription, lifestyle and insurance coverage to recommend the ideal IOL — and check if you qualify for a free premium upgrade.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="tel:+919999999999"
                className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90"
              >
                Call for Free Evaluation
              </a>
              <Link
                to="/cataract-technologies"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-secondary"
              >
                Explore Surgery Technology
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
