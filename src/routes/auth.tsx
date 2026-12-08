import { pageMeta } from "@/lib/seo";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { ADMIN_ENABLED } from "@/lib/site-features";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Shield } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  beforeLoad: () => {
    if (!ADMIN_ENABLED) throw redirect({ to: "/", statusCode: 302 });
  },
  head: () => ({ ...pageMeta("Moderator Sign In | CataractRx", "Sign in to review cataract educational discussion submissions.", "/auth"), meta: [...pageMeta("Moderator Sign In | CataractRx", "Sign in to review cataract educational discussion submissions.", "/auth").meta, { name: "robots", content: "noindex" }] }),
  component: AuthPage,
});

function AuthPage() {
  const [mode, setMode] = useState<"sign-in" | "sign-up">("sign-in");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(""); setInfo(""); setBusy(true);
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "").trim();
    const password = String(fd.get("password") ?? "");
    try {
      if (mode === "sign-in") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        window.location.replace("/admin/forum");
      } else {
        const { error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin + "/admin/forum" } });
        if (error) throw error;
        setInfo("Account created. If email confirmation is enabled, check your inbox before signing in.");
        setMode("sign-in");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-10 sm:px-6">
      <div className="w-full border border-border bg-card p-7 shadow-[var(--shadow-elevated)]">
        <div className="mb-4 flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center bg-primary text-primary-foreground"><Shield className="h-5 w-5" /></div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">Admin {mode === "sign-in" ? "sign in" : "sign up"}</h1>
            <p className="text-xs text-muted-foreground">Forum moderation access only.</p>
          </div>
        </div>
        <form onSubmit={onSubmit} className="grid gap-3" noValidate>
          <Input name="email" type="email" required placeholder="Email" autoComplete="email" />
          <Input name="password" type="password" required minLength={8} placeholder="Password (min 8 chars)" autoComplete={mode === "sign-in" ? "current-password" : "new-password"} />
          {error && <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
          {info && <p className="rounded-md bg-success/10 px-3 py-2 text-sm text-foreground">{info}</p>}
          <Button type="submit" disabled={busy}>{busy ? <><Loader2 className="animate-spin" /> Please wait</> : mode === "sign-in" ? "Sign in" : "Create account"}</Button>
        </form>
        <button type="button" onClick={() => setMode(mode === "sign-in" ? "sign-up" : "sign-in")} className="mt-3 w-full text-center text-xs text-muted-foreground hover:text-foreground">
          {mode === "sign-in" ? "Need an account? Sign up" : "Have an account? Sign in"}
        </button>
      </div>
    </main>
  );
}
