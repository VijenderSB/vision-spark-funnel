import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/forum")({
  head: () => ({
    meta: [
      { title: "Patient Forum — Cataract & IOL Discussions" },
      { name: "description", content: "Ask about cataract surgery prices, IOL options, centres & recovery. Real patient discussions, moderated and anonymous." },
      { property: "og:title", content: "Patient Forum — Cataract & IOL Discussions" },
      { property: "og:description", content: "Ask about cataract surgery prices, IOL options, centres & recovery." },
    ],
  }),
  component: () => <Outlet />,
});
