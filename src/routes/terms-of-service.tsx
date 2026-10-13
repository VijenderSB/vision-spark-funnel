import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { LegalPageBanner } from "@/components/PageBanner";

export const Route = createFileRoute("/terms-of-service")({
  head: () => pageMeta("Terms of Service | CataractRx", "Read the terms governing use of CataractRx, including medical information and treatment eligibility conditions.", "/terms-of-service"),
  component: TermsOfServicePage,
});

function TermsOfServicePage() {
  return (
    <main>
      <LegalPageBanner title="Terms of Service" introduction="Please read these Terms of Service carefully before using the CataractRx website." />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Medical Disclaimer</h2>
        <p className="text-muted-foreground">
          The information provided on this website is educational and does not constitute medical advice. Clinical suitability requires an ophthalmologist’s examination. No free-treatment incentives, referral rewards or outcome guarantees are offered through this website.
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
          The operator’s verified legal contact is awaiting confirmation. This website does not offer online appointments or treatment contracts.
        </p>
      </section>
      </div>
    </main>
  );
}
