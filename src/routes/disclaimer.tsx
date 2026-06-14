import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/disclaimer")({
  head: () => pageMeta("Medical Disclaimer | Cataract Upgrade", "Important limitations of the general medical information, eligibility tools and treatment claims on Cataract Upgrade.", "/disclaimer"),
  component: DisclaimerPage,
});

function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Disclaimer</h1>
      <p className="mt-4 text-muted-foreground">
        The information contained on the Cataract Upgrade website is for general informational purposes only.
      </p>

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
        <h2 className="text-xl font-semibold text-foreground">Eligibility & Offers</h2>
        <p className="text-muted-foreground">
          Eligibility for robotic laser cataract surgery and any free premium lens upgrade offers are determined solely through in-person clinical evaluation. Online assessments are preliminary and non-binding.
        </p>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Accuracy</h2>
        <p className="text-muted-foreground">
          While we strive to keep the information up to date and correct, we make no representations or warranties of any kind about the completeness, accuracy, or reliability of the information on this website.
        </p>
      </section>
    </div>
  );
}
