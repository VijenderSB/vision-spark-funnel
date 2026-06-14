import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/terms-of-service")({
  head: () => pageMeta("Terms of Service | Cataract Upgrade", "Read the terms governing use of Cataract Upgrade, including medical information and treatment eligibility conditions.", "/terms-of-service"),
  component: TermsOfServicePage,
});

function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Terms of Service</h1>
      <p className="mt-4 text-muted-foreground">
        Please read these Terms of Service carefully before using the Cataract Upgrade website.
      </p>

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Medical Disclaimer</h2>
        <p className="text-muted-foreground">
          The information provided on this website is for informational purposes only and does not constitute medical advice. Eligibility assessments and lens upgrade offers are subject to clinical evaluation by qualified ophthalmologists.
        </p>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Use of Service</h2>
        <p className="text-muted-foreground">
          You agree to use our services only for lawful purposes. You must not misuse our website by knowingly introducing viruses, trojans, worms, or other material that is malicious or technologically harmful.
        </p>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Changes to Terms</h2>
        <p className="text-muted-foreground">
          We may revise these terms of service at any time by amending this page. You are expected to check this page from time to time to take notice of any changes we make.
        </p>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Contact Us</h2>
        <p className="text-muted-foreground">
          If you have any questions about these Terms, please contact us at info@cataractupgrade.com.
        </p>
      </section>
    </div>
  );
}
