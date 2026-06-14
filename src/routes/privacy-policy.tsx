import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  head: () => pageMeta("Privacy Policy | Cataract Upgrade", "Learn how Cataract Upgrade collects, uses and protects information submitted through this website.", "/privacy-policy"),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Privacy Policy</h1>
      <p className="mt-4 text-muted-foreground">
        This Privacy Policy describes how your personal information is collected, used, and shared when you visit Cataract Upgrade.
      </p>

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Information We Collect</h2>
        <p className="text-muted-foreground">
          We collect information you provide directly to us, such as when you fill out our eligibility check form or contact us. This may include your name, age, city, diagnosis status, payment category, and contact details.
        </p>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">How We Use Your Information</h2>
        <p className="text-muted-foreground">
          We use the information we collect to evaluate your candidacy for robotic laser cataract surgery, assess your eligibility for premium lens upgrades, communicate with you, and improve our services.
        </p>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Sharing Your Information</h2>
        <p className="text-muted-foreground">
          We do not sell your personal information. We may share your information with our network of empanelled hospitals and surgical centres solely for the purpose of scheduling evaluations and procedures.
        </p>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Contact Us</h2>
        <p className="text-muted-foreground">
          For more information about our privacy practices, or if you have questions, please contact us at info@cataractupgrade.com.
        </p>
      </section>
    </div>
  );
}
