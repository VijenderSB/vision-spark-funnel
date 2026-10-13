import { useRouterState } from "@tanstack/react-router";
import { ScreeningEnquiryForm } from "@/components/ScreeningEnquiryForm";

export function SitewideScreeningEnquiry() {
  const pathname = useRouterState({ select: state => state.location.pathname });
  if (pathname === "/") return null;
  return <section aria-label="Screening enquiry" className="border-t border-border bg-secondary px-4 py-10 sm:px-6">
    <div className="mx-auto max-w-lg"><ScreeningEnquiryForm key={pathname} /></div>
  </section>;
}