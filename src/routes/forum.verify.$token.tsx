import { pageMeta } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { verifyForumPostByToken } from "@/lib/forum.functions";

export const Route = createFileRoute("/forum/verify/$token")({
  head: () => ({ ...pageMeta("Forum Email Verification | CataractRx", "Check the email verification status of a private forum submission.", "/forum"), meta: [...pageMeta("Forum Email Verification | CataractRx", "Check the email verification status of a private forum submission.", "/forum").meta, { name: "robots", content: "noindex" }] }),
  component: VerifyPage,
});

function VerifyPage() {
  const { token } = Route.useParams();
  const [state, setState] = useState<"loading" | "ok" | "fail">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await verifyForumPostByToken({ data: { token } });
        if (cancelled) return;
        if (res.success) {
          setState("ok");
          setMessage(res.alreadyVerified ? "This email was already verified. Editorial approval is still required." : "Email verified. Your post still requires editorial review before publication.");
        } else {
          setState("fail");
          setMessage(res.message ?? "This link is no longer valid.");
        }
      } catch (err) {
        if (cancelled) return;
        setState("fail");
        setMessage(err instanceof Error ? err.message : "Verification failed.");
      }
    })();
    return () => { cancelled = true; };
  }, [token]);

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 py-12 text-center">
      {state === "loading" && (
        <>
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="mt-4 text-sm text-muted-foreground">Verifying…</p>
        </>
      )}
      {state === "ok" && (
        <>
          <CheckCircle2 className="h-12 w-12 text-success" />
          <h1 className="mt-3 text-xl font-semibold text-foreground">Email verified</h1>
          <p className="mt-2 text-sm text-muted-foreground">{message}</p>
          <Button asChild className="mt-5"><Link to="/forum">Go to forum</Link></Button>
        </>
      )}
      {state === "fail" && (
        <>
          <XCircle className="h-12 w-12 text-destructive" />
          <h1 className="mt-3 text-xl font-semibold text-foreground">Verification failed</h1>
          <p className="mt-2 text-sm text-muted-foreground">{message}</p>
          <Button asChild variant="outline" className="mt-5"><Link to="/forum">Back to forum</Link></Button>
        </>
      )}
    </main>
  );
}
