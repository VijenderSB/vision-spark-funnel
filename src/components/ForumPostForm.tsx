import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Send, ShieldCheck } from "lucide-react";
import { submitForumPost, forumPostSchema } from "@/lib/forum.functions";
import type { ForumScope } from "@/lib/forum-scope";

type Props = {
  scope: ForumScope;
  parentId?: string | null;
  onPosted?: () => void;
  compact?: boolean;
};

export function ForumPostForm({ scope, parentId, onPosted, compact }: Props) {
  const [startedAt] = useState(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    const input = {
      scopeType: scope.scopeType,
      scopeSlug: scope.scopeSlug,
      scopeTitle: scope.title,
      parentId: parentId ?? null,
      authorName: String(form.get("authorName") ?? ""),
      mobile: String(form.get("mobile") ?? "").replace(/\D/g, ""),
      city: String(form.get("city") ?? ""),
      body: String(form.get("body") ?? ""),
      sourcePath: typeof window !== "undefined" ? window.location.pathname : "/",
      website: String(form.get("website") ?? ""),
      startedAt,
    };
    const parsed = forumPostSchema.safeParse(input);
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Check your details"); return; }
    setSubmitting(true);
    try {
      await submitForumPost({ data: parsed.data });
      setDone(true);
      (e.currentTarget as HTMLFormElement).reset();
      onPosted?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="rounded-lg border border-success/30 bg-success/5 p-4 text-sm">
        <p className="font-medium text-foreground">Posted ✓</p>
        <p className="mt-1 text-muted-foreground">Your message is live. Your mobile number stays private.</p>
        <Button type="button" variant="ghost" size="sm" className="mt-2" onClick={() => setDone(false)}>Post another</Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3" noValidate>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className={compact ? "grid gap-3" : "grid gap-3 sm:grid-cols-3"}>
        <Input name="authorName" required minLength={2} maxLength={60} placeholder="Your name" autoComplete="name" />
        <Input name="mobile" type="tel" required inputMode="numeric" pattern="[6-9][0-9]{9}" minLength={10} maxLength={10} placeholder="10-digit mobile (kept private)" autoComplete="tel" />
        <Input name="city" maxLength={60} placeholder="City (optional)" autoComplete="address-level2" />
      </div>
      <Textarea name="body" required minLength={4} maxLength={2000} placeholder={parentId ? "Write your reply..." : "Share your question or experience about cataract surgery, IOLs or pricing..."} rows={compact ? 3 : 4} />
      {error && <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><ShieldCheck className="h-3.5 w-3.5" />Mobile stays private — only your name & city show.</p>
        <Button type="submit" size="sm" disabled={submitting}>
          {submitting ? <><Loader2 className="animate-spin" /> Posting</> : <><Send /> {parentId ? "Reply" : "Post"}</>}
        </Button>
      </div>
    </form>
  );
}
