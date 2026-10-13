import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { leadTopics, submitLeadEnquiry } from "@/lib/lead-enquiry.functions";
import { cn } from "@/lib/utils";

type Props = {
  title: string;
  description: string;
  defaultCity?: string;
  defaultTopic?: (typeof leadTopics)[number];
  className?: string;
};

export function LeadEnquiryForm({ title, description, defaultCity, defaultTopic, className }: Props) {
  const [startedAt, setStartedAt] = useState(0);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [city, setCity] = useState(defaultCity ?? "");
  const [topic, setTopic] = useState<string>(defaultTopic ?? "");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => { setStartedAt(Date.now()); }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);
    try {
      await submitLeadEnquiry({
        data: {
          name,
          mobile,
          city,
          topic: topic as (typeof leadTopics)[number],
          message,
          sourcePath: window.location.pathname,
          website,
          startedAt,
        },
      });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your enquiry could not be saved. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className={cn("border-l-4 border-primary bg-secondary p-6", className)}>
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      {done ? (
        <div className="mt-3 space-y-3">
          <p className="leading-7 text-foreground">Your enquiry has been received. A representative will contact you on the mobile number provided.</p>
          <p className="text-sm text-muted-foreground">Confirm the provider's registration, services and written charges directly before arranging treatment.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-4 space-y-4">
          <p className="text-sm leading-6 text-muted-foreground">{description}</p>
          <div className="space-y-1.5">
            <Label htmlFor="lead-name">Name</Label>
            <Input id="lead-name" value={name} onChange={(e) => setName(e.target.value)} required maxLength={80} autoComplete="name" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lead-mobile">Mobile number</Label>
            <Input id="lead-mobile" value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))} required inputMode="numeric" pattern="[6-9][0-9]{9}" placeholder="10-digit mobile" autoComplete="tel" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lead-city">City</Label>
            <Input id="lead-city" value={city} onChange={(e) => setCity(e.target.value)} required maxLength={80} autoComplete="address-level2" />
          </div>
          <div className="space-y-1.5">
            <Label>Topic</Label>
            <Select value={topic} onValueChange={setTopic} required>
              <SelectTrigger><SelectValue placeholder="Select a topic" /></SelectTrigger>
              <SelectContent>
                {leadTopics.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lead-message">Message (optional)</Label>
            <Textarea id="lead-message" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={500} rows={3} />
          </div>
          <input type="text" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" name="website" />
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button type="submit" className="w-full" disabled={pending || !topic}>
            {pending && <Loader2 className="animate-spin" />}Request callback
          </Button>
          <p className="text-xs text-muted-foreground">Your details are used only to respond to this enquiry. This form does not book an appointment or confirm any price or coverage.</p>
        </form>
      )}
    </div>
  );
}
