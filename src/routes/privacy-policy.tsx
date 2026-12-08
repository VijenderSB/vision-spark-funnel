import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { LegalPageBanner } from "@/components/PageBanner";

export const Route = createFileRoute("/privacy-policy")({
  head: () => pageMeta("Privacy Policy | CataractRx", "Learn how CataractRx collects, uses and protects information submitted through this website.", "/privacy-policy"),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <main>
      <LegalPageBanner title="Privacy Policy" introduction="This Privacy Policy describes how your personal information is collected, used, and shared when you visit CataractRx." />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Information We Collect</h2>
        <p className="text-muted-foreground">
          Forum submissions collect a display name, email, mobile number, optional city, message, page context and technical request identifiers for abuse prevention. Pricing windows and insurance checklists do not collect patient or policy details. Previously submitted enquiries may remain stored pending the operator’s retention review.
        </p>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Enquiry Forms and the Aditi Chat Assistant</h2>
        <p className="text-muted-foreground">
          Enquiry forms and Aditi, our AI Cataract Care Assistant, collect only what is needed to respond to your enquiry: mobile number, and if you choose to share them, name, patient age or age group, city or locality, whether you have mediclaim and the insurer or government panel, whether a doctor has confirmed cataract, the enquiry topic, the page you were on (without query parameters), and the time and fact of your contact consent. Aditi saves your mobile number only after you tick the contact-consent box, and each later answer updates the same enquiry. You can ask Aditi questions without sharing a number. Please do not share policy numbers, identity documents, payment details or medical records in the chat. Questions typed into the chat may be processed by our AI service provider to phrase an answer; phone numbers and email addresses are removed before that. The assistant gives general information only and does not diagnose or recommend treatment.
        </p>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Website Analytics</h2>
        <p className="text-muted-foreground">
          We use Google Analytics to understand how visitors use this website, for example which pages are viewed, how visitors arrive and what type of device and browser they use. Google Analytics sets cookies and collects information such as an approximate location derived from your IP address, pages visited and time spent on the site. This information is used in aggregate to improve the website and is processed by Google under its own privacy policy. We do not send your name, mobile number, age, insurance or health details from our enquiry forms or the Aditi chat to Google Analytics. You can block or delete cookies in your browser settings, or install the Google Analytics opt-out browser add-on.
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
          The operator’s verified privacy contact, retention periods and grievance arrangements are awaiting confirmation. Do not submit personal information if you require these details before consenting.
        </p>
      </section>
      </div>
    </main>
  );
}
