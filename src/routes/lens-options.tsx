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
  Layers3,
} from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { iolManufacturers } from "@/lib/iol-catalogue";
import { IolPriceEnquiry } from "@/components/IolPriceEnquiry";
import { LensDiscussionGuide } from "@/components/LensDiscussionGuide";
import { LENS_AI_GUIDE_ENABLED } from "@/lib/site-features";
import { PageBanner } from "@/components/PageBanner";
import bannerImage from "@/assets/iol-multifocal-banner-2.jpg";

export const Route = createFileRoute("/lens-options")({
  head: () => pageMeta(
    "Cataract Lens (IOL) Options & Brands",
    "Compare monofocal, multifocal, trifocal, EDOF and toric IOL brands, materials, features and benefits for cataract surgery.",
    "/lens-options",
  ),
  component: LensOptionsPage,
});

const lensTypes = [
  {
    id: "monofocal",
    name: "Monofocal",
    icon: CircleDot,
    tagline: "Focus designed primarily for one distance.",
    description:
      "A monofocal IOL targets a single focal distance. Glasses may be needed for other tasks. Coverage and exact lens model depend on the policy or scheme.",
    bestFor: [
      "Patients happy with reading glasses after surgery",
      "Those on tight budgets or covered by basic insurance",
      "Patients discussing a single-focus target with their surgeon",
    ],
    tradeOffs: [
      "Glasses may be needed outside the selected focus target",
      "No intermediate (computer) focus without additional power",
    ],
  },
  {
    id: "multifocal",
    name: "Multifocal",
    icon: ScanEye,
    tagline: "Reduced dependence on glasses for near and distance.",
    description:
      "Multifocal IOLs split light into multiple focal points, giving you useful vision at both near and distance. They may reduce reliance on spectacles; glasses may still be needed, and glare, halos or reduced contrast can affect tasks such as night driving.",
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
      "Trifocal lenses add a third focal point for intermediate vision (computers, dashboards, kitchen work), on top of near and distance. Performance differs from a natural lens, and spectacle independence is not guaranteed.",
    bestFor: [
      "Professionals spending long hours on computers",
      "Selected patients discussing reduced spectacle dependence",
      "Active drivers who also read and use smartphones frequently",
    ],
    tradeOffs: [
      "Premium cost — may have partial insurance sub-limits",
      "Halos and glare can occur and may persist",
    ],
  },
  {
    id: "edof",
    name: "EDOF",
    icon: Infinity,
    tagline: "Designed to extend the range of focus.",
    description:
      "EDOF (Extended Depth of Focus) designs extend the range of focus. Optical approaches differ by model; halos, glare, reduced contrast and near-glasses needs remain possible.",
    bestFor: [
      "Discuss glare and halo risks, especially when driving at night",
      "Selected eyes targeting distance and intermediate tasks",
      "Retinal disease requires individual specialist assessment",
    ],
    tradeOffs: [
      "Reading glasses may still be needed for very fine print",
      "Confirm written charges and exact policy coverage",
    ],
  },
  {
    id: "toric",
    name: "Toric",
    icon: Crosshair,
    tagline: "Designed to correct suitable corneal astigmatism.",
    description:
      "Toric IOLs are monofocal or premium lenses with built-in astigmatism correction. Residual astigmatism can affect unaided vision; treatment depends on measurements and clinical assessment.",
    bestFor: [
      "Patients with suitable regular corneal astigmatism after measurement",
      "Selected eyes where astigmatism correction is clinically appropriate",
      "Can be combined with Multifocal, Trifocal or EDOF platforms",
    ],
    tradeOffs: [
      "Requires precise axis alignment during surgery",
      "Rotation after implantation can reduce effect; enhancement possible",
    ],
  },
];

function LensOptionsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <PageBanner image={bannerImage} alt="Premium multifocal intraocular lens options" maxWidth="max-w-5xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary/40 px-3 py-1 text-xs font-medium text-primary-foreground/80">
            <Glasses className="h-3.5 w-3.5 text-accent-on-dark" />
            Intraocular Lens Information
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-primary-foreground sm:text-5xl">
            Lens (IOL) Options for Cataract Surgery
          </h1>
          <p className="mt-4 max-w-2xl text-base text-primary-foreground/80 sm:text-lg">
            Choosing the right intraocular lens is as important as the surgery itself.
            Understand the differences between monofocal, multifocal, trifocal, EDOF and toric lenses, including their limitations.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#upgrade"
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90"
            >
              Lens selection and costs
            </a>
            <Link
              to="/cashless-mediclaim"
              className="rounded-lg border border-primary-foreground/30 bg-primary/30 px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/50"
            >
              Insurance Coverage
            </Link>
          </div>
      </PageBanner>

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
               className="border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:p-8"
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
                        Considerations for discussion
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

      {/* IOL Brands */}
      <section className="border-t border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Layers3 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                IOL brands available in the market
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Major international and Indian lens families commonly available through cataract centres in India.
              </p>
            </div>
          </div>

           <div className="mt-8 overflow-hidden border border-border bg-card shadow-[var(--shadow-soft)]">
            <div className="overflow-x-auto">
              <table className="min-w-[1100px] w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary/60">
                    <th className="px-5 py-4 font-semibold text-foreground">Manufacturer & brands</th>
                    <th className="px-5 py-4 font-semibold text-foreground">Types</th>
                    <th className="px-5 py-4 font-semibold text-foreground">Material</th>
                    <th className="px-5 py-4 font-semibold text-foreground">Features</th>
                    <th className="px-5 py-4 font-semibold text-foreground">Intended optical function</th>
                     <th className="px-5 py-4 font-semibold text-foreground">Price information</th>
                  </tr>
                </thead>
                <tbody>
                  {iolManufacturers.map((lens) => (
                    <tr key={lens.slug} className="border-b border-border align-top last:border-b-0">
                      <td className="w-60 px-5 py-5">
                        <Link to="/iol-manufacturers/$manufacturer" params={{ manufacturer: lens.slug }} className="font-semibold text-foreground transition hover:text-primary">{lens.name}</Link>
                        <div className="mt-2 flex flex-wrap gap-x-2 gap-y-1 leading-relaxed">
                          {lens.brands.map((brand, index) => (
                            <span key={brand.slug}><Link to="/iol-brands/$brand" params={{ brand: brand.slug }} className="text-muted-foreground transition hover:text-primary hover:underline">{brand.name}</Link>{index < lens.brands.length - 1 ? <span className="text-muted-foreground">,</span> : null}</span>
                          ))}
                        </div>
                      </td>
                      <td className="px-5 py-5 leading-relaxed text-muted-foreground">{lens.types}</td>
                      <td className="px-5 py-5 leading-relaxed text-muted-foreground">{lens.material}</td>
                      <td className="px-5 py-5 leading-relaxed text-muted-foreground">{lens.features}</td>
                      <td className="px-5 py-5 leading-relaxed text-muted-foreground">{lens.benefits}</td>
                       <td className="w-40 px-5 py-5"><IolPriceEnquiry iolContext={`${lens.name} IOL lenses`} size="sm" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Brand and model availability changes by centre, lens power and regulatory supply. The surgeon recommends a lens only after examining the cornea, retina, biometry, lifestyle needs and ocular health. Brand names belong to their respective owners; inclusion does not imply endorsement.
          </p>
        </div>
      </section>

      {/* Quick Summary Table */}
      <section className="border-t border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            At-a-glance comparison
          </h2>
           <div className="mt-6 overflow-hidden border border-border bg-card shadow-[var(--shadow-soft)]">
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
                      "Model / eye dependent",
                      "Model / eye dependent",
                      "Model / eye dependent",
                      "Model / eye dependent",
                    ],
                    [
                      "Intermediate (PC)",
                      "Limited",
                      "Model / eye dependent",
                      "Model / eye dependent",
                      "Model / eye dependent",
                    ],
                    [
                      "Near (reading)",
                      "Requires glasses",
                      "Model / eye dependent",
                      "Model / eye dependent",
                      "Model / eye dependent",
                    ],
                    [
                      "Night driving",
                      "Model / eye dependent",
                      "Glare may affect driving",
                      "Glare may affect driving",
                      "Model / eye dependent",
                    ],
                    [
                      "Halos / glare",
                      "Possible; model dependent",
                      "Possible",
                      "Possible",
                      "Possible; model dependent",
                    ],
                    [
                      "Insurance cover",
                      "Policy dependent",
                      "Policy dependent",
                      "Policy dependent",
                      "Policy dependent",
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
              Optical performance varies by exact model and eye health. Glare or halos may persist. Driving should resume only when your treating clinician considers it appropriate.
            </p>
          </div>
        </div>
      </section>

      {/* Feature and patient benefit matrix */}
      <section id="feature-benefit-matrix" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">Feature and patient benefit matrix</h2>
        <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">Each cell shows the lens feature and what it can mean for a patient. These are general design traits; actual results depend on the exact model, eye measurements and eye health.</p>
        <div className="mt-6 overflow-x-auto border border-border bg-card shadow-[var(--shadow-soft)]">
          <table className="min-w-[900px] w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="w-44 px-4 py-3 font-semibold text-foreground">Aspect</th>
                <th className="px-4 py-3 font-semibold text-foreground">Monofocal / Aspheric IOL</th>
                <th className="px-4 py-3 font-semibold text-foreground">Multifocal / Trifocal IOL</th>
                <th className="px-4 py-3 font-semibold text-foreground">EDOF IOL</th>
              </tr>
            </thead>
            <tbody>
              {([
                ["Optical design", ["Single focal point; aspheric optics aim to reduce spherical aberration.", "Clear, high-contrast image at one chosen distance."], ["Splits light into two or three focal points (near, intermediate, distance).", "Can provide vision at several distances without changing glasses."], ["Elongates one focal point into a continuous range.", "Smoother vision from distance to arm's length."]],
                ["Distance vision", ["Usually the target distance.", "Sharp distance vision for driving, TV and walking."], ["Included as one focal point.", "Distance vision often without glasses."], ["Included in the extended range.", "Distance vision often without glasses."]],
                ["Intermediate (computer, dashboard)", ["Limited when set for distance.", "Glasses may be needed for screen work."], ["Trifocals add a dedicated intermediate focus.", "Computer and cooking distances may be clearer."], ["Main strength of the design.", "Screen and dashboard tasks may be comfortable without glasses."]],
                ["Near (reading, phone)", ["Not provided when set for distance.", "Reading glasses usually needed."], ["Dedicated near focus.", "Reading may be possible without glasses in good light."], ["Partial; varies by model.", "Reading glasses may still be needed for fine print."]],
                ["Contrast and low-light vision", ["Highest contrast of the three types.", "Better suited to night driving and dim settings."], ["Light is divided, so contrast can be lower.", "Some patients notice reduced sharpness in dim light."], ["Usually closer to monofocal than multifocal.", "Moderate contrast trade-off for added range."]],
                ["Halos and glare", ["Least likely, though possible.", "Fewer night-time visual effects."], ["More commonly reported, especially at night.", "Most patients adapt, but some find them persistent."], ["Possible; generally fewer than multifocal.", "Lower risk of night-time rings around lights."]],
                ["Adaptation period", ["Usually short.", "Vision tends to feel natural quickly."], ["Brain may need weeks to months to adapt.", "Patience is needed for best results."], ["Usually shorter than multifocal.", "Easier transition for many patients."]],
                ["Astigmatism (toric option)", ["Toric versions widely available.", "Can reduce dependence on distance glasses."], ["Toric versions available for many models.", "Range of vision with astigmatism correction."], ["Toric versions available for many models.", "Extended range with astigmatism correction."]],
                ["Eye health requirements", ["Suitable for most eyes, including some with other eye conditions.", "Broadest option when the retina or cornea is not ideal."], ["Needs a healthy retina, cornea and tear film.", "May not be advised with glaucoma, macular disease or dry eye."], ["More tolerant than multifocal in some eyes.", "May be an option where multifocal is not advised."]],
                ["Typical cost level", ["Generally lowest.", "More often within standard insurance limits."], ["Generally highest.", "Extra cost may not be covered by insurance."], ["Generally mid to high.", "Check written estimate and policy cover."]],
              ] as [string, [string, string], [string, string], [string, string]][]).map(([aspect, ...cells]) => (
                <tr key={aspect} className="border-b border-border align-top last:border-b-0">
                  <th scope="row" className="px-4 py-3 font-medium text-foreground">{aspect}</th>
                  {cells.map(([feature, benefit], i) => (
                    <td key={i} className="px-4 py-3">
                      <p className="text-foreground">{feature}</p>
                      <p className="mt-1.5 text-xs leading-5 text-muted-foreground"><span className="font-semibold text-primary">For the patient: </span>{benefit}</p>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Educational overview only. No lens guarantees spectacle independence or freedom from glare. Your surgeon will advise which lens, if any, suits your eyes.</p>
      </section>

      <section id="upgrade" className="mx-auto max-w-5xl px-4 py-12 sm:px-6"><h2 className="text-2xl font-semibold text-foreground">Lens selection and written charges</h2><p className="mt-4 leading-7 text-muted-foreground">An IOL should be selected after biometry, corneal and retinal assessment, and discussion of visual needs, risks and alternatives. Ask for the exact model and an itemised estimate; insurance or scheme coverage must be confirmed in writing. No lens is suitable for every eye or guarantees spectacle independence.</p></section>

      {/* AI discussion guide */}
      {LENS_AI_GUIDE_ENABLED && (
        <section className="border-t border-border/60 bg-secondary/30">
          <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
            <LensDiscussionGuide />
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="border-t border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="rounded-3xl border border-border bg-gradient-to-br from-primary/10 to-background p-8 sm:p-10">
            <h3 className="text-2xl font-semibold tracking-tight text-foreground">
              Not sure which lens is right for you?
            </h3>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Discuss lens suitability, realistic outcomes and written charges with the treating ophthalmologist.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="#upgrade"
                className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90"
              >
                Read selection considerations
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
