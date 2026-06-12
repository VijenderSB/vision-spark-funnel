import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/lens-options")({
  component: LensOptionsPage,
});

function LensOptionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        Lens (IOL) Options
      </h1>
      <p className="mt-4 text-muted-foreground">
        Explore premium intraocular lens choices for cataract surgery —
        monofocal, multifocal, toric, and EDOF lenses tailored to your vision goals.
      </p>
    </div>
  );
}
