import { createFileRoute, redirect } from "@tanstack/react-router";
import { FIND_CARE_ENABLED } from "@/lib/site-features";
import { PageBanner } from "@/components/PageBanner";
import { CareDirectory } from "@/components/CareDirectory";
import careBanner from "@/assets/centre-banner.png";
import { careProviders, careReviewedAt } from "@/lib/care-catalogue";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/find-care")({
  beforeLoad: () => {
    if (!FIND_CARE_ENABLED) throw redirect({ to: "/", statusCode: 302 });
  },
  head: () => pageMeta("Find Eye Hospitals, Clinics & Surgeons in India | CataractRx", "Find real eye hospitals, clinics and surgeons by city and documented cataract technology. Explore official provider sources and confirm branch availability directly.", "/find-care"),
  component: FindCarePage,
});

function FindCarePage() {
  return <>
    <PageBanner image={careBanner} alt="Illustration of an eye-care consultation" maxWidth="max-w-7xl">
      <p className="text-xs font-semibold uppercase text-accent-on-dark">India · eye-care directory</p>
      <h1 className="mt-3 text-4xl font-bold text-primary-foreground sm:text-5xl">Find care</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-primary-foreground/90 sm:text-lg">Eye hospitals, clinics and surgeons, with official sources and documented cataract services. Confirm the location and suitable care directly with the provider.</p>
    </PageBanner>
    <CareDirectory providers={careProviders} reviewedAt={careReviewedAt} />
  </>;
}