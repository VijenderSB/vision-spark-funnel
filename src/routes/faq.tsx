import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, HelpCircle } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { pageMeta } from "@/lib/seo";
import bannerImage from "@/assets/banner-cataract-overview.jpg";

export const Route = createFileRoute("/faq")({
  head: () => pageMeta(
    "Cataract Surgery FAQs: Lenses, Cost, Insurance & Recovery",
    "Answers to common patient questions about cataract surgery — eligibility, lens choices, cost, cashless insurance, the procedure and recovery.",
    "/faq",
  ),
  component: FaqPage,
});

const faqGroups = [
  {
    group: "Eligibility & timing",
    items: [
      {
        q: "When should a cataract be operated on?",
        a: "When the cataract interferes with activities that matter to you — reading, driving, work or independence — and an examination confirms it is the main cause of your vision problem. Cataracts do not need to become 'mature' before surgery.",
      },
      {
        q: "Am I too old for cataract surgery?",
        a: "Age alone is not a barrier. Suitability depends on your general health, the condition of the eye and whether surgery is expected to improve your vision. Your ophthalmologist and physician assess this together.",
      },
      {
        q: "Can both eyes be operated on the same day?",
        a: "Most surgeons operate on one eye first and schedule the second after the first has healed, though some centres offer same-day bilateral surgery in selected cases. This is a clinical decision made with your surgeon.",
      },
    ],
  },
  {
    group: "Lenses (IOLs)",
    items: [
      {
        q: "Which cataract lens is best for me?",
        a: "There is no single 'best' lens. Monofocal lenses give clear focus at one distance, toric lenses correct astigmatism, and EDOF, multifocal and trifocal lenses extend the focus range with different trade-offs such as halos at night. The right choice depends on your eyes, lifestyle and expectations — see our lens options guide and discuss with your surgeon.",
      },
      {
        q: "Will I still need glasses after surgery?",
        a: "With a standard monofocal lens, most people need glasses for near or distance tasks. Premium lenses can reduce dependence on glasses for many activities, but no lens guarantees freedom from glasses in all situations.",
      },
      {
        q: "Are premium lenses safe?",
        a: "All IOLs used in India must meet regulatory requirements. Premium designs have known trade-offs — for example, multifocal lenses can cause halos around lights at night. Your surgeon will explain the benefits and limitations for your eyes.",
      },
    ],
  },
  {
    group: "Cost & insurance",
    items: [
      {
        q: "How much does cataract surgery cost?",
        a: "Costs vary by city, hospital, technology and lens choice. Prices shown on this site are indicative only; the treating provider confirms final charges after clinical evaluation.",
      },
      {
        q: "Is cataract surgery covered by insurance?",
        a: "Most Indian health-insurance policies cover cataract surgery, usually after a waiting period, and many hospitals offer cashless treatment through TPAs. Coverage, limits and lens reimbursement vary by policy — check with your insurer. See our cashless mediclaim guide for the documents and approval process.",
      },
      {
        q: "Do CGHS, ECHS or DGEHS panels cover cataract surgery?",
        a: "Empanelled government schemes generally cover cataract surgery at approved rates at empanelled hospitals. Confirm current empanelment and referral requirements with the hospital and your scheme office.",
      },
    ],
  },
  {
    group: "The procedure & recovery",
    items: [
      {
        q: "Does cataract surgery hurt?",
        a: "Surgery is usually performed with anaesthetic eye drops, so most patients feel pressure but not pain. Mild irritation or a gritty feeling for a day or two afterwards is common.",
      },
      {
        q: "How long does recovery take?",
        a: "Vision often improves within a few days, and most people resume routine activities within a week. Full healing takes about four to six weeks, during which you use prescribed eye drops and avoid rubbing the eye, heavy lifting and dirty water.",
      },
      {
        q: "What are the risks?",
        a: "Cataract surgery is one of the most commonly performed operations, but no surgery is risk-free. Possible complications include infection, swelling, retinal detachment and clouding of the lens capsule (treatable with a quick laser procedure). Your surgeon will explain the risks that apply to your eyes.",
      },
    ],
  },
] as const;

function FaqPage() {
  return (
    <main className="min-h-screen bg-background">
      <PageBanner image={bannerImage} alt="Patient asking questions about cataract surgery">
        <div className="inline-flex items-center gap-2 border-l-2 border-accent-on-dark bg-primary/40 px-3 py-1 text-xs font-medium text-primary-foreground/80">
          <HelpCircle className="h-3.5 w-3.5 text-accent-on-dark" />
          Patient questions
        </div>
        <h1 className="mt-4 max-w-3xl text-3xl font-semibold text-primary-foreground sm:text-5xl">
          Frequently asked questions
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-primary-foreground/80 sm:text-lg">
          Straight answers about eligibility, lenses, cost, insurance, the procedure and recovery. These answers are general information — your examining ophthalmologist advises on your specific case.
        </p>
      </PageBanner>

      <section className="mx-auto max-w-4xl space-y-12 px-4 py-12 sm:px-6 lg:py-16">
        {faqGroups.map((group) => (
          <section key={group.group}>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">{group.group}</h2>
            <div className="mt-5 space-y-4">
              {group.items.map((item) => (
                <details key={item.q} className="group border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
                  <summary className="cursor-pointer list-none font-medium text-foreground marker:hidden">
                    {item.q}
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}

        <section className="border-l-4 border-primary bg-secondary p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-foreground">Still have a question?</h2>
          <p className="mt-2 leading-7 text-muted-foreground">
            Browse the patient forum to see what others ask about lenses, prices and hospitals, or read the detailed guides.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/forum" className="inline-flex items-center gap-2 bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">
              Visit the patient forum <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/blog" className="inline-flex items-center gap-2 border border-border px-5 py-2.5 text-sm font-medium text-foreground">
              Browse all guides
            </Link>
          </div>
        </section>
      </section>
    </main>
  );
}
