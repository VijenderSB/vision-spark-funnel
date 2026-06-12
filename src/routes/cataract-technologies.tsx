import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Microscope,
  Zap,
  Shield,
  Clock,
  Users,
  Activity,
  Eye,
  ScanEye,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
  HeartPulse,
  Monitor,
  FileCheck,
  Phone,
  Sparkles,
  Target,
  Layers,
} from "lucide-react";
import { RoboticEligibilityCheck } from "@/components/RoboticEligibilityCheck";

export const Route = createFileRoute("/cataract-technologies")({
  head: () => ({
    meta: [
      {
        title:
          "Advanced Cataract Surgery Technology — Robotic Laser & FLACS",
      },
      {
        name: "description",
        content:
          "Explore robotic laser-assisted cataract surgery (FLACS), phacoemulsification, advanced diagnostics and safety protocols. See what to expect before, during and after your procedure.",
      },
      {
        property: "og:title",
        content: "Advanced Cataract Surgery Technology — Robotic Laser & FLACS",
      },
      {
        property: "og:description",
        content:
          "Learn how femtosecond laser and robotic automation deliver safer, more precise cataract outcomes.",
      },
    ],
  }),
  component: CataractTechnologiesPage,
});

const technologies = [
  {
    id: "phaco",
    name: "Phacoemulsification",
    icon: Zap,
    tagline: "The gold-standard ultrasound technique — fast and proven.",
    description:
      "Phacoemulsification uses high-frequency ultrasound to gently break the cloudy lens into tiny fragments, which are then suctioned out through a micro-incision (2–2.5 mm). A foldable IOL is inserted through the same opening. No stitches are needed in most cases, and recovery is rapid.",
    bestFor: [
      "Most cataract patients across all age groups",
      "Those with dense or mature cataracts",
      "Patients seeking a cost-effective, insurance-covered procedure",
    ],
    highlights: [
      "Self-sealing micro-incision (sutureless)",
      "Topical anaesthesia (eye drops) in most cases",
      "Day-care procedure — home within 1–2 hours",
    ],
  },
  {
    id: "flacs",
    name: "Femtosecond Laser (FLACS)",
    icon: Target,
    tagline: "Bladeless, computer-guided precision for critical steps.",
    description:
      "Femtosecond Laser-Assisted Cataract Surgery (FLACS) replaces manual blades with a femtosecond laser to create the corneal incision, open the capsule and soften the cataract. The laser is programmed from your pre-operative scan, delivering micron-level accuracy that reduces human variability.",
    bestFor: [
      "Patients wanting the highest precision and predictability",
      "Those with premium multifocal / trifocal / toric IOLs",
      "Individuals with Fuchs' dystrophy or fragile corneas",
    ],
    highlights: [
      "Laser-created capsulotomy is 10× more precise than manual",
      "Reduced phaco energy = gentler on the corneal endothelium",
      "Better IOL centration and rotational stability for toric lenses",
    ],
  },
  {
    id: "robotic",
    name: "Robotic Laser Workflow",
    icon: Microscope,
    tagline: "Integrated robotics guide every step from scan to seat.",
    description:
      "Our robotic laser workflow connects diagnostic imaging directly to the surgical laser. The system maps your eye's unique anatomy, plans incision geometry and IOL positioning, then executes with robotic stability. Surgeon oversight remains total, but the machine eliminates hand-tremor and fatigue-related errors.",
    bestFor: [
      "Patients who value consistency and reproducibility",
      "Complex cases requiring arcuate incisions or premium toric alignment",
      "Anyone anxious about human error in delicate eye surgery",
    ],
    highlights: [
      "Image-guided registration locks the plan to your eye in real time",
      "Robotic docking prevents movement during laser delivery",
      "Closed-loop feedback adjusts for eye drift instantly",
    ],
  },
];

const workflowSteps = [
  {
    step: "01",
    title: "Advanced Diagnostics & Biometry",
    description:
      "We capture high-resolution OCT, corneal topography and optical biometry (IOLMaster / Lenstar). These measurements determine the exact IOL power, astigmatism correction and laser treatment plan tailored to your eye.",
    icon: Monitor,
  },
  {
    step: "02",
    title: "Surgical Planning & Simulation",
    description:
      "Your surgeon loads your scan data into the laser workstation. The software simulates incision placement, capsulotomy size and lens fragmentation pattern. You review the plan and expected outcomes before the day of surgery.",
    icon: FileCheck,
  },
  {
    step: "03",
    title: "Robotic Docking & Laser Execution",
    description:
      "On surgery day, the robotic laser interface docks gently to your eye. Within seconds the laser creates the incision, performs the capsulotomy and softens the cataract — all blade-free and with sub-micron accuracy.",
    icon: Target,
  },
  {
    step: "04",
    title: "Ultrasound Aspiration & IOL Insertion",
    description:
      "The softened lens is removed with minimal ultrasound energy. Your chosen IOL is injected through the micro-incision and centred precisely. The incision self-seals without stitches in most cases.",
    icon: Eye,
  },
  {
    step: "05",
    title: "Immediate Verification & Recovery",
    description:
      "Before you leave, the surgeon confirms IOL position and incision integrity. Most patients notice clearer vision within hours. Full healing and final prescription stabilise over 2–4 weeks.",
    icon: Sparkles,
  },
];

const safetyItems = [
  {
    title: "Infection Control",
    description:
      "Strict aseptic protocol, povidone-iodine preparation, sterile drapes and single-use instrumentation minimise endophthalmitis risk to well below international benchmarks.",
    icon: Shield,
  },
  {
    title: "Real-Time Monitoring",
    description:
      "Intra-operative OCT and waveform analysis track corneal thickness, capsular integrity and phaco energy in real time. Alerts trigger instantly if parameters drift outside safe ranges.",
    icon: Activity,
  },
  {
    title: "Surgeon Oversight",
    description:
      "Robotic and laser systems assist — they do not replace — the surgeon. Every critical decision, from IOL selection to final positioning, is made by a fellowship-trained cataract specialist.",
    icon: HeartPulse,
  },
  {
    title: "Emergency Readiness",
    description:
      "All operating suites are equipped with rescue instruments, viscoelastic agents and backup power. Complication protocols are rehearsed quarterly by the entire surgical team.",
    icon: AlertCircle,
  },
];

const patientExpectations = [
  {
    phase: "Before Surgery",
    items: [
      "Comprehensive eye exam including corneal mapping and retinal screening",
      "Discussion of IOL options, lifestyle goals and insurance coverage",
      "Pre-operative instructions: eye drops, fasting timeline and medication review",
      "A counsellor will call you 24 hours before to confirm arrival time",
    ],
  },
  {
    phase: "Day of Surgery",
    items: [
      "Arrive 60–90 minutes early for dilation and anaesthetic preparation",
      "Procedure duration: 10–20 minutes per eye (laser steps add 3–5 minutes)",
      "You are awake but comfortable; topical drops or mild sedation are used",
      "A transparent shield is placed over the eye; you can go home shortly after",
    ],
  },
  {
    phase: "After Surgery",
    items: [
      "Rest for the remainder of the day; avoid rubbing the eye or getting water in it",
      "Use prescribed antibiotic and anti-inflammatory drops exactly as directed",
      "Mild grittiness, watering and light sensitivity are normal for 24–48 hours",
      "Follow-up visits at day 1, week 1 and month 1 to monitor healing",
    ],
  },
];

function CataractTechnologiesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="border-b border-border/60 bg-gradient-to-b from-secondary/40 to-background">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <Microscope className="h-3.5 w-3.5 text-primary" />
            Next-Generation Cataract Care
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Advanced Cataract Surgery Technology
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            From bladeless femtosecond lasers to robotic image-guidance, discover
            how modern cataract surgery delivers safer, more precise vision
            correction — and what you can expect every step of the way.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#workflow"
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90"
            >
              See the Laser Workflow
            </a>
            <Link
              to="/lens-options"
              className="rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-secondary"
            >
              Compare Lens Options
            </Link>
          </div>
        </div>
      </section>

      {/* Technology Comparison */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Compare surgical technologies
        </h2>
        <p className="mt-3 text-muted-foreground">
          Not every patient needs laser or robotics, but understanding the
          options helps you make an informed choice with your surgeon.
        </p>

        <div className="mt-8 space-y-6">
          {technologies.map((tech) => (
            <div
              key={tech.id}
              id={tech.id}
              className="rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <tech.icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">
                    {tech.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary">
                    {tech.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {tech.description}
                  </p>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
                        Best for
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {tech.bestFor.map((item) => (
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
                        Key highlights
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {tech.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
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

      {/* Quick Comparison Table */}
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
                      Phacoemulsification
                    </th>
                    <th className="px-4 py-3 font-semibold text-foreground sm:px-6">
                      FLACS
                    </th>
                    <th className="px-4 py-3 font-semibold text-foreground sm:px-6">
                      Robotic Laser
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Incision", "Manual blade / diamond", "Laser-created", "Laser-created + robotic dock"],
                    ["Capsulotomy", "Manual forceps / needle", "Laser circular", "Laser circular + real-time OCT"],
                    ["Lens fragmentation", "Ultrasound only", "Laser softening + ultrasound", "Laser softening + ultrasound"],
                    ["IOL centration", "Surgeon-guided", "Laser-guided", "Image-guided robotic lock"],
                    ["Ultrasound energy", "Standard", "Reduced up to 40%", "Reduced up to 45%"],
                    ["Recovery time", "1–3 days", "1–2 days", "1–2 days"],
                    ["Insurance coverage", "Full / cashless", "Partial / top-up", "Partial / top-up"],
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
          </div>
      </div>
    </section>

    <RoboticEligibilityCheck />

    {/* Robotic Laser Workflow */}
      <section id="workflow" className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Layers className="h-5 w-5" />
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            The 5-Step Robotic Laser Workflow
          </h2>
        </div>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          From your first scan to your final follow-up, every stage is designed
          for precision, comfort and transparency.
        </p>

        <div className="mt-8 space-y-4">
          {workflowSteps.map((s) => (
            <div
              key={s.step}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 sm:p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <s.icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    Step {s.step}
                  </span>
                </div>
                <h3 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Safety */}
      <section className="border-t border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10 text-success">
              <Shield className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Safety Protocols & Risk Management
            </h2>
          </div>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Modern cataract surgery is one of the safest procedures in medicine.
            Our layered safety systems make it even safer.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {safetyItems.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-card p-5"
              >
                <div className="flex items-center gap-2">
                  <item.icon className="h-4 w-4 shrink-0 text-primary" />
                  <p className="text-sm font-semibold text-foreground">
                    {item.title}
                  </p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-success/30 bg-success/10 p-4 text-sm text-foreground">
            <p className="font-medium flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-success" />
              Did you know?
            </p>
            <p className="mt-1 text-muted-foreground">
              Cataract surgery has a success rate exceeding 98% globally.
              Complications such as posterior capsule rupture or endophthalmitis
              occur in less than 0.5% of cases when modern sterile technique and
              real-time monitoring are used.
            </p>
          </div>
        </div>
      </section>

      {/* Patient Expectations */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent-foreground">
            <Users className="h-5 w-5" />
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            What Patients Can Expect
          </h2>
        </div>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Knowing what happens before, during and after surgery removes anxiety
          and helps you prepare for a smooth recovery.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {patientExpectations.map((phase) => (
            <div
              key={phase.phase}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                {phase.phase}
              </h3>
              <ul className="mt-4 space-y-3">
                {phase.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="rounded-3xl border border-border bg-gradient-to-br from-primary/10 to-background p-8 sm:p-10">
            <h3 className="text-2xl font-semibold tracking-tight text-foreground">
              Ready to explore your cataract surgery options?
            </h3>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Book a consultation to find out which technology — phaco,
              femtosecond laser or robotic workflow — is best suited to your
              eyes, lifestyle and insurance coverage.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="tel:+919999999999"
                className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90"
              >
                Call for Consultation
              </a>
              <Link
                to="/cashless-mediclaim"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-secondary"
              >
                Check Insurance Coverage
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
