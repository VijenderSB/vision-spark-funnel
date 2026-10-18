import { createFileRoute, Outlet } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/forum")({
  head: () => pageMeta("Patient Forum | CataractRx", "Educational cataract discussions, published patient experiences and source-linked FAQs. Not medical advice.", "/forum"),
  component: () => <Outlet />,
});
