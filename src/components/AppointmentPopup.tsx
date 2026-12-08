import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { X, ShieldCheck, FileCheck2, Landmark } from "lucide-react";
import { ScreeningEnquiryForm } from "@/components/ScreeningEnquiryForm";

const STORAGE_KEY = "crx_appointment_popup_dismissed";
const SHOW_DELAY_MS = 25000;
const SCROLL_THRESHOLD = 0.5;

const trustPoints = [
  { icon: ShieldCheck, label: "Mediclaim information" },
  { icon: FileCheck2, label: "TPA guidance" },
  { icon: Landmark, label: "CGHS / ECHS panel guidance" },
];

export function AppointmentPopup() {
  const pathname = useRouterState({ select: state => state.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      dismissed = false;
    }
    if (dismissed) return;

    let shown = false;
    const show = () => {
      // Don't interrupt a visitor who is chatting with Aditi.
      if (document.querySelector('[data-aditi-open="true"]')) return;
      if (!shown) {
        shown = true;
        setOpen(true);
      }
    };
    const timer = window.setTimeout(show, SHOW_DELAY_MS);
    const onScroll = () => {
      const doc = document.documentElement;
      if (doc.scrollHeight <= 0) return;
      const scrolled = (window.scrollY + window.innerHeight) / doc.scrollHeight;
      if (scrolled >= SCROLL_THRESHOLD) show();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function close() {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // storage unavailable; popup simply stays closable for this view
    }
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Request a cataract screening callback"
      className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-foreground/60 p-4 backdrop-blur-sm"
      onClick={close}
    >
      <div className="relative my-auto w-full max-w-md" onClick={event => event.stopPropagation()}>
        <button
          type="button"
          aria-label="Close"
          onClick={close}
          className="absolute -right-2 -top-2 z-10 rounded-full bg-foreground p-2 text-background shadow-lg transition-colors hover:bg-foreground/80"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="overflow-hidden rounded-lg border border-border bg-card shadow-2xl">
          <div className="bg-primary px-5 py-5 text-primary-foreground sm:px-6">
            <p className="text-xs font-semibold uppercase text-accent-on-dark">Cataract screening</p>
            <h2 className="mt-2 text-2xl font-semibold leading-snug">
              Planning cataract surgery? Unsure which lens suits you?
            </h2>
            <p className="mt-2 text-sm leading-6 text-primary-foreground/85">
              Request a screening callback — share your details and a coordinator will respond to your enquiry.
            </p>
            <ul className="mt-4 grid grid-cols-3 gap-2">
              {trustPoints.map(point => (
                <li
                  key={point.label}
                  className="flex flex-col items-center gap-1.5 rounded-md border border-primary-foreground/25 bg-primary-foreground/10 px-2 py-2.5 text-center"
                >
                  <point.icon className="h-4 w-4" aria-hidden="true" />
                  <span className="text-[11px] font-medium leading-4">{point.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-4 sm:p-5">
            <ScreeningEnquiryForm />
          </div>
        </div>
      </div>
    </div>
  );
}
