import { useEffect, useState } from "react";

// Floating WhatsApp button (bottom right). Aditi chat sits bottom left.
const WHATSAPP_NUMBER = "918800770952";
const PREFILL = "Hi CataractRx, I would like to know about cataract surgery.";

export function WhatsAppButton() {
  const [formFocused, setFormFocused] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  // Stay out of the way on mobile while a form field is focused or the Aditi chat is open full-screen.
  useEffect(() => {
    const onIn = (e: FocusEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t || t.closest(".aditi-chat")) return;
      setFormFocused(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    };
    const onOut = () => setFormFocused(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    const observer = new MutationObserver(() => setChatOpen(!!document.querySelector('[data-aditi-open="true"]')));
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["data-aditi-open"], childList: true });
    setChatOpen(!!document.querySelector('[data-aditi-open="true"]'));
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
      observer.disconnect();
    };
  }, []);

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(PREFILL)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with CataractRx on WhatsApp (+91 88007 70952)"
      className={`fixed bottom-4 right-4 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.22)] transition hover:scale-105 hover:brightness-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 sm:bottom-6 sm:right-6 ${formFocused || chatOpen ? "max-sm:hidden" : ""}`}
    >
      <svg viewBox="0 0 32 32" className="h-8 w-8" fill="currentColor" aria-hidden>
        <path d="M16.04 3C9.06 3 3.4 8.63 3.4 15.57c0 2.22.59 4.39 1.7 6.3L3.3 28.5l6.83-1.78a12.7 12.7 0 0 0 5.9 1.47h.01c6.97 0 12.64-5.63 12.64-12.57C28.68 8.63 23.01 3 16.04 3Zm0 22.98h-.01a10.5 10.5 0 0 1-5.36-1.46l-.38-.23-4.05 1.06 1.08-3.93-.25-.4a10.4 10.4 0 0 1-1.6-5.55c0-5.76 4.71-10.45 10.5-10.45 2.8 0 5.44 1.09 7.42 3.07a10.36 10.36 0 0 1 3.07 7.39c0 5.77-4.71 10.5-10.42 10.5Zm5.75-7.83c-.31-.16-1.86-.92-2.15-1.02-.29-.1-.5-.16-.71.16-.21.31-.81 1.02-1 1.23-.18.21-.37.23-.68.08-.31-.16-1.33-.49-2.53-1.56-.93-.83-1.56-1.85-1.75-2.16-.18-.31-.02-.48.14-.64.14-.14.31-.37.47-.55.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.55-.08-.16-.71-1.71-.97-2.34-.26-.61-.52-.53-.71-.54h-.6c-.21 0-.55.08-.84.39-.29.31-1.1 1.07-1.1 2.62 0 1.54 1.13 3.04 1.29 3.25.16.21 2.22 3.38 5.37 4.74.75.32 1.34.52 1.8.66.76.24 1.44.2 1.99.12.61-.09 1.86-.76 2.12-1.49.26-.73.26-1.36.18-1.49-.08-.13-.29-.21-.6-.37Z" />
      </svg>
    </a>
  );
}
