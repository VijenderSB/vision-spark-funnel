import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Send, ShieldCheck, MailCheck } from "lucide-react";
import { submitForumPost, forumPostSchema } from "@/lib/forum.functions";
import type { ForumScope } from "@/lib/forum-scope";

type Props = {
  scope: ForumScope;
  parentId?: string | null;
  onPosted?: () => void;
  compact?: boolean;
};

type PendingState = {
  postId: string;
};

export function ForumPostForm({ scope, parentId, onPosted, compact }: Props) {
  const [startedAt] = useState(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState<PendingState | null>(null);

  const reset = () => {
    setError("");
    setDone(false);
    setPending(null);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const element = e.currentTarget;
    const form = new FormData(element);
    const input = {
      scopeType: scope.scopeType,
      scopeSlug: scope.scopeSlug,
      scopeTitle: scope.title,
      parentId: parentId ?? null,
      authorName: String(form.get("authorName") ?? ""),
      email: String(form.get("email") ?? "").trim(),
      mobile: String(form.get("mobile") ?? "").replace(/\D/g, ""),
      city: String(form.get("city") ?? ""),
      body: String(form.get("body") ?? ""),
      sourcePath: typeof window !== "undefined" ? window.location.pathname : "/",
      website: String(form.get("website") ?? ""),
      startedAt,
    };
    if (form.get("consent") !== "on") { setError("Please consent to moderation and the stated public display before submitting."); return; }
    const parsed = forumPostSchema.safeParse(input);
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Check your details"); return; }
    setSubmitting(true);
    try {
      const result = await submitForumPost({ data: parsed.data });
      setPending({ postId: result.postId });
      element.reset();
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
        <p className="font-medium text-foreground">Submitted for review</p>
        <p className="mt-1 text-muted-foreground">Your message is not public. Editorial approval is required even when your email has been verified.</p>
        <Button type="button" variant="ghost" size="sm" className="mt-2" onClick={reset}>Post another</Button>
      </div>
    );
  }

  if (pending) {
    return (
      <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm">
        <p className="flex items-center gap-2 font-medium text-foreground"><MailCheck className="h-4 w-4" /> Submission held privately</p>
        <p className="mt-1 text-muted-foreground">
          Your submission is private. Email delivery is not yet configured, so no code or link has been sent. Publication remains paused until email verification and editorial review are available.
        </p>

        <Button type="button" variant="outline" size="sm" className="mt-3" onClick={reset}>Back to discussion</Button>
        <label className="flex items-start gap-2 text-xs leading-5 text-muted-foreground"><input type="checkbox" name="consent" required className="mt-0.5" />I consent to storage for moderation and verification. If approved, my display name, city and message will be public. I will not include private patient records.</label>
      {error && <p role="alert" className="mt-2 rounded-md bg-destructive/10 px-3 py-2 text-xs text-destructive">{error}</p>}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3" noValidate>
      <div className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0" aria-hidden="true">
        <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className={compact ? "grid gap-3" : "grid gap-3 sm:grid-cols-2"}>
        <Input name="authorName" required minLength={2} maxLength={60} placeholder="Your name" autoComplete="name" />
        <Input name="email" type="email" required maxLength={120} placeholder="Email (for verification)" autoComplete="email" />
        <Input name="mobile" type="tel" required inputMode="numeric" pattern="[6-9][0-9]{9}" minLength={10} maxLength={10} placeholder="10-digit mobile (private)" autoComplete="tel" />
        <Input name="city" maxLength={60} placeholder="City (optional)" autoComplete="address-level2" />
      </div>
      <Textarea name="body" required minLength={4} maxLength={2000} placeholder={parentId ? "Write an educational reply..." : "Ask an educational question about cataract, IOLs, insurance or charges..."} rows={compact ? 3 : 4} />
      <p className="text-xs leading-5 text-muted-foreground">No testimonials, provider ratings, product endorsements, referral offers or promotional outcomes. Do not include identifiable patient records. Submitted posts require email verification and editorial approval.</p>
      <label className="flex items-start gap-2 text-xs leading-5 text-muted-foreground"><input type="checkbox" name="consent" required className="mt-0.5" />I consent to storage for moderation and verification. If approved, my display name, city and message will be public. I will not include private patient records.</label>
      {error && <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><ShieldCheck className="h-3.5 w-3.5" />Email & mobile stay private — only your name & city show.</p>
        <Button type="submit" size="sm" disabled={submitting}>
          {submitting ? <><Loader2 className="animate-spin" /> Posting</> : <><Send /> {parentId ? "Reply" : "Post"}</>}
        </Button>
      </div>
    </form>
  );
}
