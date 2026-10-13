import { useEffect, useId, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { leadEnquirySchema } from "@/lib/lead-enquiry-schema";
import { submitLeadEnquiry } from "@/lib/lead-enquiry.functions";
import { cn } from "@/lib/utils";

export function ScreeningEnquiryForm({ className, tone = "solid" }: { className?: string; tone?: "solid" | "glass" }) {
  const glass = tone === "glass";
  const fieldClass = glass ? "border-foreground/25 bg-background/80" : undefined;
  const id = useId();
  const submitEnquiry = useServerFn(submitLeadEnquiry);
  const [startedAt, setStartedAt] = useState(0);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("I want to have book for Cataract Screening");
  const [website, setWebsite] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { setStartedAt(Date.now()); }, []);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (pending) return;
    setError(null);
    const parsed = leadEnquirySchema.safeParse({
      name, age: age === "" ? undefined : Number(age), mobile, message,
      city: "Not provided", topic: "Appointment callback", kind: "screening",
      sourcePath: window.location.pathname, website, startedAt,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    setPending(true);
    try {
      const result = await submitEnquiry({ data: parsed.data });
      if (result.success) setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your request could not be saved. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return <div className={cn("w-full rounded-lg border border-border bg-card p-5 text-card-foreground sm:p-6", glass && "border-primary-foreground/25 bg-card/65 shadow-2xl backdrop-blur-xl", className)}>
    <h2 className="text-xl font-semibold">Request cataract screening</h2>
    {done ? <div role="status" className="mt-5 space-y-3">
      <CheckCircle2 className="h-8 w-8 text-primary" />
      <p className="font-medium">Your screening request has been saved.</p>
      <p className="text-sm leading-6 text-muted-foreground">This is an enquiry, not a confirmed appointment. The treating provider must confirm availability and any charges.</p>
    </div> : <form aria-label="Cataract screening request" onSubmit={onSubmit} className="mt-5 space-y-4">
      <div className="space-y-1.5"><Label htmlFor={`${id}-name`}>Name</Label><Input id={`${id}-name`} value={name} onChange={e => setName(e.target.value)} autoComplete="name" required minLength={2} maxLength={80} className={fieldClass} /></div>
      <div className="grid grid-cols-[80px_minmax(0,1fr)] gap-3 sm:grid-cols-[90px_minmax(0,1fr)]">
        <div className="space-y-1.5"><Label htmlFor={`${id}-age`}>Age</Label><Input id={`${id}-age`} type="number" inputMode="numeric" min={1} max={120} step={1} value={age} onChange={e => setAge(e.target.value)} required className={fieldClass} /></div>
        <div className="space-y-1.5"><Label htmlFor={`${id}-mobile`}>Mobile</Label><Input id={`${id}-mobile`} type="tel" value={mobile} onChange={e => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))} inputMode="numeric" autoComplete="tel-national" pattern="[6-9][0-9]{9}" maxLength={10} placeholder="10-digit mobile" required className={fieldClass} /></div>
      </div>
      <div className="space-y-1.5"><Label htmlFor={`${id}-message`}>Message</Label><Textarea id={`${id}-message`} value={message} onChange={e => setMessage(e.target.value)} maxLength={500} rows={3} className={fieldClass} /></div>
      <input name="website" value={website} onChange={e => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <Button type="submit" className="w-full" disabled={pending || !startedAt}>{pending ? <Loader2 className="animate-spin" /> : <Send />} {pending ? "Submitting…" : "Submit"}</Button>
      <p className={cn("text-xs leading-5 text-muted-foreground", glass && "text-foreground/80")}>Your details are used to respond to this request. Submission does not confirm an appointment, price or treatment suitability.</p>
    </form>}
  </div>;
}