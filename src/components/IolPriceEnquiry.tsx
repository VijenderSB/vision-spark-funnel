import { useEffect, useRef, useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { CheckCircle2, IndianRupee, Loader2, ShieldCheck } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { iolPriceEnquirySchema, submitIolPriceEnquiry } from "@/lib/iol-price.functions";
import { checkButtonContrast } from "@/lib/contrast-check";

const PAYMENT_OPTIONS = ["Cash", "Insurance", "CGHS", "ECHS", "DGEHS", "PSU", "Corporate"] as const;

type Props = {
  iolContext: string;
  size?: ButtonProps["size"];
  variant?: ButtonProps["variant"];
  className?: string;
  banner?: boolean;
};

export function IolPriceEnquiry({ iolContext, size = "default", variant = "default", className, banner }: Props) {
  const [open, setOpen] = useState(false);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [paymentCategory, setPaymentCategory] = useState<(typeof PAYMENT_OPTIONS)[number]>("Cash");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    checkButtonContrast(triggerRef.current, `IolPriceEnquiry (${iolContext})`);
  }, [iolContext, banner, variant]);


  const onOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (nextOpen) {
      setStartedAt(Date.now());
      setSubmitted(false);
      setError("");
    }
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const formData = new FormData(event.currentTarget);
    const input = {
      patientName: String(formData.get("patientName") ?? ""),
      mobile: String(formData.get("mobile") ?? "").replace(/\D/g, ""),
      city: String(formData.get("city") ?? ""),
      age: String(formData.get("age") ?? ""),
      paymentCategory,
      iolContext,
      sourcePath: window.location.pathname,
      website: String(formData.get("website") ?? ""),
      startedAt,
    };
    const validation = iolPriceEnquirySchema.safeParse(input);
    if (!validation.success) {
      setError(validation.error.issues[0]?.message ?? "Check the patient details and try again.");
      return;
    }
    setSubmitting(true);
    try {
      await submitIolPriceEnquiry({ data: validation.data });
      setSubmitted(true);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "We could not submit your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild><Button ref={triggerRef} type="button" size={size} variant={banner ? "ghost" : variant} className={cn(banner && "bg-primary-foreground text-primary shadow-lg hover:bg-primary-foreground/90", className)}><IndianRupee /> Price of IOL</Button></DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        {submitted ? (
          <div className="py-8 text-center"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/10"><CheckCircle2 className="h-8 w-8 text-success" /></div><DialogTitle className="mt-5 text-2xl">Enquiry received</DialogTitle><DialogDescription className="mx-auto mt-2 max-w-sm">Our cataract care coordinator will contact the patient with current pricing and availability for {iolContext}.</DialogDescription><Button type="button" className="mt-6" onClick={() => setOpen(false)}>Done</Button></div>
        ) : (
          <>
            <DialogHeader><DialogTitle className="flex items-center gap-2 text-xl"><IndianRupee className="h-5 w-5 text-primary" /> Price of IOL</DialogTitle><DialogDescription>Share patient details to receive current pricing and availability for <span className="font-medium text-foreground">{iolContext}</span>.</DialogDescription></DialogHeader>
            <form onSubmit={onSubmit} className="mt-2 grid gap-4" noValidate>
              <div className="absolute -left-[9999px]" aria-hidden="true"><label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label></div>
              <Field label="Patient full name"><Input name="patientName" required minLength={2} maxLength={80} autoComplete="name" placeholder="Patient name" /></Field>
              <div className="grid gap-4 sm:grid-cols-2"><Field label="Mobile number"><Input name="mobile" type="tel" required inputMode="numeric" pattern="[6-9][0-9]{9}" minLength={10} maxLength={10} autoComplete="tel" placeholder="10-digit mobile" /></Field><Field label="Patient age"><Input name="age" type="number" required min={1} max={120} inputMode="numeric" placeholder="Age" /></Field></div>
              <Field label="City"><Input name="city" required minLength={2} maxLength={80} autoComplete="address-level2" placeholder="City" /></Field>
              <Field label="Payment category"><Select value={paymentCategory} onValueChange={(value) => setPaymentCategory(value as (typeof PAYMENT_OPTIONS)[number])}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{PAYMENT_OPTIONS.map((option) => <SelectItem key={option} value={option}>{option}</SelectItem>)}</SelectContent></Select></Field>
              {error && <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
              <Button type="submit" size="lg" disabled={submitting} className="mt-1 w-full">{submitting ? <><Loader2 className="animate-spin" /> Submitting</> : "Request IOL price"}</Button>
              <p className="flex items-start justify-center gap-1.5 text-center text-xs text-muted-foreground"><ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />Details are confidential and used only for this cataract enquiry.</p>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="grid gap-1.5"><span className="text-sm font-medium text-foreground">{label}</span>{children}</label>;
}