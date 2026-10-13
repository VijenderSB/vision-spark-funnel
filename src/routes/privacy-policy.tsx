import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { LegalPageBanner } from "@/components/PageBanner";

export const Route = createFileRoute("/privacy-policy")({
  head: () => pageMeta("Privacy Policy | Cataract Upgrade", "Learn how Cataract Upgrade collects, uses and protects information submitted through this website.", "/privacy-policy"),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <main>
      <LegalPageBanner title="Privacy Policy" introduction="This Privacy Policy describes how your personal information is collected, used, and shared when you visit Cataract Upgrade." />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Information We Collect</h2>
        <p className="text-muted-foreground">
          Forum submissions collect a display name, email, mobile number, optional city, message, page context and technical request identifiers for abuse prevention. Pricing windows and insurance checklists do not collect patient or policy details. Previously submitted enquiries may remain stored pending the operator’s retention review.
        </p>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">How We Use Your Information</h2>
        <p className="text-muted-foreground">
          Forum information is used for verification, moderation and abuse prevention, not diagnosis or surgical eligibility. Email and mobile are excluded from public access; approved messages display the chosen name and city. Do not include private patient records or other people’s personal information in a message.
        </p>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Sharing Your Information</h2>
        <p className="text-muted-foreground">
          Authorised moderators can review submissions and contact details. This website does not automatically forward forum submissions to hospitals or arrange appointments. Avoid sending identity, insurance or medical documents through unverified channels.
        </p>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Contact Us</h2>
        <p className="text-muted-foreground">
          For more information about our privacy practices, or if you have questions, please contact us at info@cataractupgrade.com.
        </p>
      </section>
      </div>
    </main>
  );
}
