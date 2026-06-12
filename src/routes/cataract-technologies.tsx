import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/cataract-technologies")({
  component: CataractTechnologiesPage,
});

function CataractTechnologiesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        Cataract Technologies
      </h1>
      <p className="mt-4 text-muted-foreground">
        Discover the latest advancements in cataract surgery — phacoemulsification,
        femtosecond laser-assisted cataract surgery (FLACS), and advanced diagnostic
        technologies for precise outcomes.
      </p>
    </div>
  );
}
