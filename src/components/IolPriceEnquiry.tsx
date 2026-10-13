import { useEffect, useRef, useState } from "react";
import { IndianRupee, Loader2 } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { checkButtonContrast } from "@/lib/contrast-check";
import { submitIolPriceEnquiry } from "@/lib/iol-price.functions";
import { cn } from "@/lib/utils";

type Props = { iolContext: string; size?: ButtonProps["size"]; variant?: ButtonProps["variant"]; className?: string; banner?: boolean };

const paymentCategories = ["Cash", "Insurance", "CGHS", "ECHS", "DGEHS", "PSU", "Corporate"] as const;

export function IolPriceEnquiry({ iolContext, size = "default", variant = "default", className, banner }: Props) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(false);
  const [startedAt, setStartedAt] = useState(0);
  const [patientName, setPatientName] = useState("");
  const [mobile, setMobile] = useState("");
  const [city, setCity] = useState("");
  const [age, setAge] = useState("");
  const [paymentCategory, setPaymentCategory] = useState<string>("");
  const [website, setWebsite] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => { checkButtonContrast(ref.current, `IOL price information (${iolContext})`); }, [iolContext, banner]);
  useEffect(() => { if (open) { setStartedAt(Date.now()); setDone(false); setError(null); } }, [open]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);
    try {
      await submitIolPriceEnquiry({
        data: {
          patientName,
          mobile,
          city,
          age: Number(age),
          paymentCategory: paymentCategory as (typeof paymentCategories)[number],
          iolContext,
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
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button ref={ref} size={size} variant={banner ? "ghost" : variant} className={cn(banner && "bg-primary-foreground text-primary shadow-lg hover:bg-primary-foreground/90", className)}>
          <IndianRupee />Price of IOL
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Request price information</DialogTitle>
          <DialogDescription>{iolContext}</DialogDescription>
        </DialogHeader>
        {done ? (
          <div className="space-y-3">
            <p className="leading-7 text-foreground">Your enquiry has been received. A representative will contact you on the mobile number provided.</p>
            <p className="text-sm text-muted-foreground">Please also ask the treating hospital for a written, itemised estimate identifying the exact lens model, surgeon and facility fees, investigations, medicines and follow-up.</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <p className="text-sm leading-6 text-muted-foreground">Share your details and we will call you back with price information for this lens. Submitting this form does not book surgery or confirm any price.</p>
            <div className="space-y-1.5">
              <Label htmlFor="iol-name">Patient name</Label>
              <Input id="iol-name" value={patientName} onChange={(e) => setPatientName(e.target.value)} required maxLength={80} autoComplete="name" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="iol-mobile">Mobile number</Label>
              <Input id="iol-mobile" value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))} required inputMode="numeric" pattern="[6-9][0-9]{9}" placeholder="10-digit mobile" autoComplete="tel" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="iol-city">City</Label>
                <Input id="iol-city" value={city} onChange={(e) => setCity(e.target.value)} required maxLength={80} autoComplete="address-level2" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="iol-age">Age</Label>
                <Input id="iol-age" type="number" min={1} max={120} value={age} onChange={(e) => setAge(e.target.value)} required />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Payment method</Label>
              <Select value={paymentCategory} onValueChange={setPaymentCategory} required>
                <SelectTrigger><SelectValue placeholder="Select payment method" /></SelectTrigger>
                <SelectContent>
                  {paymentCategories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            {/* Honeypot: hidden from users, catches bots */}
            <input type="text" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" name="website" />
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={pending || !paymentCategory}>
              {pending && <Loader2 className="animate-spin" />}Request callback
            </Button>
            <p className="text-xs text-muted-foreground">Your details are used only to respond to this enquiry. Lens selection must follow clinical assessment.</p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
