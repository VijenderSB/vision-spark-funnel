const redirects: Record<string, string> = {
  "/about-cataractrx": "/",
  "/contacts": "/",
  "/disclamier": "/disclaimer",
  "/terms-of-use": "/terms-of-service",
  "/signs-you-might-have-eye-cataracts": "/about-cataract/symptoms",
  "/why-choose-us": "/",
  "/diagnosis-of-cataracts": "/about-cataract/diagnosis",
  "/best-cataract-lens-options": "/lens-options",
  "/cataract-lens-types-and-price-eye-surgery": "/lens-options",
  "/cashless-cataract-surgery-insurance-tpa-government-panel-options-in-india": "/cashless-mediclaim",
  "/acrysof-iq-vivity-iol": "/iol-brands/vivity",
  "/clareon-vivity-iol": "/iol-brands/vivity",
  "/luxsmart-iol": "/iol-brands/luxsmart",
  "/luxsmart-iol-clearer-vision-at-all-distances-without-compromise": "/iol-brands/luxsmart",
  "/eyhance-iol-clearer-vision-modern-lifestyle": "/iol-brands/tecnis-eyhance",
  "/eyhance-iol-lens-in-india": "/iol-brands/tecnis-eyhance",
  "/eyhance-iol-lens-in-india-benefits-risks-and-lens-comparison": "/iol-brands/tecnis-eyhance",
  "/eyhance-iol-lens-in-india-surgery-guide": "/iol-brands/tecnis-eyhance",
  "/puresee-lens-review": "/iol-brands/tecnis-puresee",
  "/tecnis-puresee-iol-lens-in-india": "/iol-brands/tecnis-puresee",
  "/tecnis-synergy-iol": "/iol-brands/tecnis-synergy",
  "/panoptix-iol": "/iol-brands/panoptix",
  "/healing-touch-eye-centre": "/centres/healing-touch-eye-centre",
  "/tewari-eye-centre": "/centres/tewari-eye-centre",
  "/khanna-eye-centre": "/centres/khanna-eye-centre",
  "/meera-gupta-72-year-testimonial-premium-cataract-surgery": "/testimonials",
  "/rajesh-pundit-65-year-testimonial-premium-cataract-surgery": "/testimonials",
  "/ramesh-67-year-male-testimonial-premium-cataract-surgery": "/testimonials",
  "/testimonials-category/common": "/testimonials",
};

export function getLegacyRedirect(pathname: string) {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return redirects[normalized];
}