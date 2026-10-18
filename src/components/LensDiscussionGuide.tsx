import { useId, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ClipboardList, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { lensGuideInputSchema, generateLensDiscussionGuide } from "@/lib/lens-guide.functions";
import type { LensGuideOutput } from "@/lib/ai/lens-guide.server";
import { cn } from "@/lib/utils";

export function LensDiscussionGuide({ className }: { className?: string }) {
  const id = useId();
  const generate = useServerFn(generateLensDiscussionGuide);
  const [concerns, setConcerns] = useState("");
  const [age, setAge] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [guide, setGuide] = useState<LensGuideOutput | null>(null);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (pending) return;
    setError(null);
    const parsed = lensGuideInputSchema.safeParse({
      concerns,
      age: age === "" ? undefined : Number(age),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your input.");
      return;
    }
    setPending(true);
    try {
      const result = await generate({ data: parsed.data });
      setGuide(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "The discussion guide could not be prepared. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className={cn("rounded-lg border border-border bg-card p-5 text-card-foreground sm:p-6", className)}>
      <div className="flex items-start gap-3">
        <Sparkles className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
        <div>
          <h2 className="text-xl font-semibold">Prepare for your clinic callback</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Describe your vision concerns or surgery questions in your own words. Our AI-powered tool will suggest
            questions worth asking your ophthalmologist — it does not diagnose or recommend any lens or treatment.
          </p>
        </div>
      </div>

      <form aria-label="Lens discussion guide" onSubmit={onSubmit} className="mt-5 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor={`${id}-concerns`}>Your concerns or questions</Label>
          <Textarea
            id={`${id}-concerns`}
            value={concerns}
            onChange={event => setConcerns(event.target.value)}
            maxLength={1000}
            rows={4}
            required
            minLength={10}
            placeholder="For example: I drive at night and glare from headlights troubles me. I read a lot and want to know if I will still need glasses after surgery…"
          />
        </div>
        <div className="max-w-[120px] space-y-1.5">
          <Label htmlFor={`${id}-age`}>Age (optional)</Label>
          <Input
            id={`${id}-age`}
            type="number"
            inputMode="numeric"
            min={1}
            max={120}
            step={1}
            value={age}
            onChange={event => setAge(event.target.value)}
          />
        </div>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <Button type="submit" disabled={pending}>
          {pending ? <Loader2 className="animate-spin" /> : <ClipboardList />}
          {pending ? "Preparing your questions…" : "Suggest discussion questions"}
        </Button>
      </form>

      {guide && (
        <div className="mt-6 border-t border-border pt-5">
          <p className="leading-7 text-muted-foreground">{guide.summary}</p>
          <h3 className="mt-4 font-semibold">Questions to ask your ophthalmologist</h3>
          <ol className="mt-3 list-decimal space-y-2.5 pl-5 leading-7">
            {guide.questions.map((question, index) => (
              <li key={index}>{question}</li>
            ))}
          </ol>
          <p className="mt-4 rounded-md bg-secondary p-3 text-sm leading-6 text-muted-foreground">
            {guide.reminder} This list is educational and AI-generated; it is not medical advice, a diagnosis, or a
            recommendation for any lens or procedure.
          </p>
        </div>
      )}
    </div>
  );
}
