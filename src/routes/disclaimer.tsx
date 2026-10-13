import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { LegalPageBanner } from "@/components/PageBanner";

export const Route = createFileRoute("/disclaimer")({
  head: () => pageMeta("Medical Disclaimer | Cataract Upgrade", "Important limitations of the general medical information, eligibility tools and treatment claims on Cataract Upgrade.", "/disclaimer"),
  component: DisclaimerPage,
});

function DisclaimerPage() {
  return (
    <main>
      <LegalPageBanner title="Disclaimer" introduction="The information contained on the Cataract Upgrade website is for general informational purposes only." />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Not Medical Advice</h2>
        <p className="text-muted-foreground">
          Nothing on this website constitutes professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
        </p>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">No Doctor-Patient Relationship</h2>
        <p className="text-muted-foreground">
          Use of this website does not create a doctor-patient relationship. Any communication through this website does not constitute medical advice or a consultation.
        </p>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Clinical decisions and limitations</h2>
        <p className="text-muted-foreground">
          A website cannot establish surgical or insurance eligibility. Treatment choices require an ophthalmologist’s examination and informed consent. No surgical method or IOL guarantees an outcome, spectacle independence or absence of complications. Confirm written charges and insurance approval directly.
        </p>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Accuracy</h2>
        <p className="text-muted-foreground">
          While we strive to keep the information up to date and correct, we make no representations or warranties of any kind about the completeness, accuracy, or reliability of the information on this website.
        </p>
      </section>
      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Images, assisted content and endorsements</h2>
        <p className="text-muted-foreground">Some educational copy and topic illustrations were created with AI assistance and require clinical review. Illustrations and equipment banners do not depict a documented patient outcome or prove a listed centre’s facilities. Patient endorsements, promotional stories, ratings and before-and-after outcome advertising are not displayed. Product listings are informational, not recommendations.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Medical communication standards</h2>
        <p className="text-muted-foreground">The site’s communication is being aligned with the NMC ethical advertising and public communication guidelines dated 6 October 2026. Final compliance also depends on verified clinical facts, image rights, privacy practices and the operator’s referral and advertising arrangements; this statement is not a certification.</p>
        <a className="text-primary underline" href="https://nmc.org.in/whats-new/download/1874" target="_blank" rel="noopener noreferrer">NMC ethical advertising and public communication notice</a>
      </section>
      </div>
    </main>
  );
}
