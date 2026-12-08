import { Link } from "@tanstack/react-router";
import footerLogoAsset from "@/assets/cataractrx-logo-dark.png";
import { Mail, MapPin, MessageSquareText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { regionalCityList } from "@/lib/cities";
import { centres } from "@/lib/centres";
import { EYE_CENTRES_ENABLED, FIND_CARE_ENABLED, FORUM_ENABLED } from "@/lib/site-features";
import { forumLinks } from "@/components/ForumNavigation";
import { SocialIcons } from "@/components/SocialIcons";


const learning = [
  ["Cataract overview", "/about-cataract"], ["Symptoms", "/about-cataract/symptoms"], ["Diagnosis", "/about-cataract/diagnosis"],
  ["Treatment", "/about-cataract/treatment"], ["Lens options", "/lens-options"], ["Surgery technologies", "/cataract-technologies"],
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      {FORUM_ENABLED && <div className="border-b border-background/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-accent-on-dark">Have a cataract question?</p>
            <h2 className="mt-2 text-2xl font-semibold">Discuss cataract information and questions.</h2>
          </div>
          <Button asChild variant="secondary" size="lg"><Link to="/forum"><MessageSquareText className="h-5 w-5" />Visit patient forum</Link></Button>
        </div>
      </div>}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="inline-flex items-center" aria-label="CataractRx home">
            <img src={footerLogoAsset} alt="CataractRx — upgrade to premium cataract lens" className="h-[64px] w-auto" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-background/70">Clear, practical information about cataract symptoms, surgery, intraocular lenses, insurance and local care options in India.</p>
          <div className="mt-5 space-y-2 text-sm text-background/70">
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-accent-on-dark" />Delhi NCR, India</p>
          </div>
          <SocialIcons className="mt-5" />
        </div>
        <FooterColumn title="Patient guides" links={learning.map(([label, to]) => ({ label, to }))} />
        <FooterColumn title={FIND_CARE_ENABLED ? "Find care" : "Cities"} links={[...(FIND_CARE_ENABLED ? [{ label: "Eye hospitals & surgeons", to: "/find-care" }] : []), ...(EYE_CENTRES_ENABLED ? Object.values(centres).slice(0, 3) : []).map((item) => ({ label: item.name, to: `/centres/${item.slug}` })), ...(EYE_CENTRES_ENABLED ? regionalCityList.slice(0, 4) : [...regionalCityList, { name: "All cities", slug: "cataract-surgery-cities" }].slice(0, 7)).map((item) => ({ label: item.name, to: `/${item.slug}` }))]} />
        <FooterColumn title="Support & policies" links={[
          { label: "Cashless mediclaim", to: "/cashless-mediclaim" }, { label: "Patient decision guide", to: "/testimonials" }, ...(FORUM_ENABLED ? forumLinks : []).map((item) => ({ ...item, label: item.to === "/forum" ? "Patient forum" : item.label })),
          { label: "Privacy policy", to: "/privacy-policy" }, { label: "Terms of service", to: "/terms-of-service" }, { label: "Medical disclaimer", to: "/disclaimer" },
        ]} />
      </div>
      <div className="border-t border-background/15">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-accent-on-dark">Important disclaimer</p>
          <div className="mt-1.5 space-y-1 text-[11px] leading-[1.5] text-background/60">
            <p>All prices shown on this site, including in the menus above, are indicative and provided for informational purposes only. Actual treatment charges may vary depending on the healthcare provider, location, technology, individual clinical requirements and services included. Final pricing and treatment suitability shall be determined by the treating healthcare provider following clinical evaluation. The information does not constitute a treatment offer, price guarantee or recommendation to undergo any particular procedure.</p>
            <p>Parts of this site are drafted with AI assistance from published source material and reviewed before publication. This site provides patient information and is not a substitute for examination by an ophthalmologist.</p>
          </div>
          <p className="mt-1 text-[11px] leading-[1.5] text-background/45">Educational copy is AI-assisted and illustrations are AI-generated; images are illustrative, not documented patient outcomes. Directory listings are not rankings or endorsements. Official provider profiles are not independent verification of practitioner registration or credentials.</p>
        </div>
      </div>
      <div className="border-t border-background/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 pb-24 pt-5 text-xs text-background/55 sm:px-6 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} CataractRx. All rights reserved.</p>
          <p>Educational information only. No treatment guarantees or provider endorsements.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: Array<{ label: string; to: string }> }) {
  return <div><h3 className="text-sm font-bold uppercase text-accent-on-dark">{title}</h3><ul className="mt-4 space-y-2.5">{links.map((item) => <li key={`${item.to}-${item.label}`}><Link to={item.to} className="text-sm text-background/70 transition hover:text-background">{item.label}</Link></li>)}</ul></div>;
}