import { useEffect, useRef } from "react";
import { IndianRupee } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { checkButtonContrast } from "@/lib/contrast-check";
import { cn } from "@/lib/utils";
type Props = { iolContext: string; size?: ButtonProps["size"]; variant?: ButtonProps["variant"]; className?: string; banner?: boolean };
export function IolPriceEnquiry({ iolContext, size = "default", variant = "default", className, banner }: Props) {
  const ref = useRef<HTMLButtonElement | null>(null);
  useEffect(() => { checkButtonContrast(ref.current, `IOL price information (${iolContext})`); }, [iolContext, banner]);
  return <Dialog><DialogTrigger asChild><Button ref={ref} size={size} variant={banner ? "ghost" : variant} className={cn(banner && "bg-primary-foreground text-primary shadow-lg hover:bg-primary-foreground/90", className)}><IndianRupee />Price of IOL</Button></DialogTrigger><DialogContent><DialogHeader><DialogTitle>Price information</DialogTitle><DialogDescription>{iolContext}</DialogDescription></DialogHeader><p className="leading-7 text-muted-foreground">A verified current price is not published for this lens. Ask the treating hospital for an itemised written estimate identifying the exact model and power, lens charge, surgeon and facility fees, investigations, medicines and follow-up.</p><p className="leading-7 text-muted-foreground">Insurance and scheme payments depend on written approval and applicable limits. Lens selection must follow clinical assessment, not an incentive or brand endorsement.</p><p className="text-sm text-muted-foreground">No patient details are collected in this price-information window.</p></DialogContent></Dialog>;
}
