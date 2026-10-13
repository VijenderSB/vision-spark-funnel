import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { ForumThreadView } from "@/components/ForumThreadView";
import { scopeFromParams } from "@/lib/forum-scope";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/forum/$scopeType/$scopeSlug")({
  loader: ({ params }) => {
    const scope = scopeFromParams(params.scopeType, params.scopeSlug);
    if (!scope) throw notFound();
    return { scope };
  },
  head: ({ loaderData, params }) => pageMeta(`${loaderData?.scope.title ?? "Discussion"} | CataractRx Forum`, `Moderated educational questions about ${loaderData?.scope.contextLabel ?? "cataract care"}. No endorsements or promotional outcomes.`, `/forum/${params.scopeType}/${params.scopeSlug}`),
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
