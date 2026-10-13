import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/forum")({
  head: () => ({
    meta: [
      { title: "Patient Forum — Cataract & IOL Discussions" },
      { name: "description", content: "Educational cataract and IOL questions, subject to verification and editorial review. No endorsements or promotional treatment stories." },
      { property: "og:title", content: "Patient Forum — Cataract & IOL Discussions" },
      { property: "og:description", content: "Ask about cataract surgery prices, IOL options, centres & recovery." },
    ],
  }),
  component: () => <Outlet />,
});
