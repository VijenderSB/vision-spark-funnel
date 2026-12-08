import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { FORUM_ENABLED } from "@/lib/site-features";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/forum")({
  beforeLoad: () => {
    if (!FORUM_ENABLED) throw redirect({ to: "/", statusCode: 302 });
  },
  head: () => pageMeta("Patient Forum | CataractRx", "Educational cataract discussions, published patient experiences and source-linked FAQs. Not medical advice.", "/forum"),
  component: () => <Outlet />,
});
