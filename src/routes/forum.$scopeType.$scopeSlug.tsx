import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { ForumThreadView } from "@/components/ForumThreadView";
import { scopeFromParams } from "@/lib/forum-scope";

export const Route = createFileRoute("/forum/$scopeType/$scopeSlug")({
  loader: ({ params }) => {
    const scope = scopeFromParams(params.scopeType, params.scopeSlug);
    if (!scope) throw notFound();
    return { scope };
  },
  head: ({ loaderData }) => loaderData ? ({
    meta: [
      { title: `${loaderData.scope.title} — Patient Forum` },
      { name: "description", content: `Read and join the patient discussion about ${loaderData.scope.contextLabel} on Cataract Upgrade.` },
    ],
  }) : { meta: [] },
  component: ThreadPage,
  notFoundComponent: () => <p className="mx-auto max-w-3xl px-4 py-10">Discussion not found.</p>,
  errorComponent: ({ error }) => <p className="mx-auto max-w-3xl px-4 py-10 text-sm text-destructive">{error instanceof Error ? error.message : "This discussion could not load."}</p>,
});

function ThreadPage() {
  const loaderData = Route.useLoaderData();
  if (!loaderData) return null;
  const { scope } = loaderData;
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link to="/forum" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" />All discussions</Link>
      <div className="mt-4">
        <ForumThreadView scope={scope} />
      </div>
    </main>
  );
}
