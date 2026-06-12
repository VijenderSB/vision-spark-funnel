import { Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about-cataract")({
  component: AboutCataractLayout,
});

function AboutCataractLayout() {
  return <Outlet />;
}