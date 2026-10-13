import { Link } from "@tanstack/react-router";
import { Eye, Mail, MapPin, MessageSquareText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { regionalCityList } from "@/lib/cities";
import { centres } from "@/lib/centres";

const learning = [
  ["Cataract overview", "/about-cataract"], ["Symptoms", "/about-cataract/symptoms"], ["Diagnosis", "/about-cataract/diagnosis"],
  ["Treatment", "/about-cataract/treatment"], ["Lens options", "/lens-options"], ["Surgery technologies", "/cataract-technologies"],
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="border-b border-background/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-accent">Have a cataract question?</p>
            <h2 className="mt-2 text-2xl font-semibold">Discuss cataract information and questions.</h2>
          </div>
          <Button asChild variant="secondary" size="lg"><Link to="/forum"><MessageSquareText className="h-5 w-5" />Visit patient forum</Link></Button>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-3 text-background">
            <span className="flex h-11 w-11 items-center justify-center bg-primary"><Eye className="h-6 w-6" /></span>
            <span className="text-xl font-bold">CataractRx</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-background/70">Clear, practical information about cataract symptoms, surgery, intraocular lenses, insurance and local care options in India.</p>
          <div className="mt-5 space-y-2 text-sm text-background/70">
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-accent" />Delhi NCR, India</p>
          </div>
        </div>
        <FooterColumn title="Patient guides" links={learning.map(([label, to]) => ({ label, to }))} />
        <FooterColumn title="Find care" links={[...Object.values(centres).slice(0, 3).map((item) => ({ label: item.name, to: `/centres/${item.slug}` })), ...regionalCityList.slice(0, 4).map((item) => ({ label: item.name, to: `/${item.slug}` }))]} />
        <FooterColumn title="Support & policies" links={[
          { label: "Cashless mediclaim", to: "/cashless-mediclaim" }, { label: "Patient decision guide", to: "/testimonials" }, { label: "Patient forum", to: "/forum" },
          { label: "Privacy policy", to: "/privacy-policy" }, { label: "Terms of service", to: "/terms-of-service" }, { label: "Medical disclaimer", to: "/disclaimer" },
        ]} />
      </div>
      <div className="border-t border-background/15">
        <div className="mx-auto max-w-7xl space-y-3 px-4 py-6 text-xs leading-6 text-background/70 sm:px-6">
          <h2 className="text-[11px] font-bold uppercase tracking-wide text-accent">Important disclaimer</h2>
          <p>All prices shown on this site, including in the menus above, are indicative and provided for informational purposes only. Actual treatment charges may vary depending on the healthcare provider, location, technology, individual clinical requirements and services included. Final pricing and treatment suitability shall be determined by the treating healthcare provider following clinical evaluation. The information does not constitute a treatment offer, price guarantee or recommendation to undergo any particular procedure.</p>
          <p>Parts of this site are drafted with AI assistance from published source material and reviewed before publication. This site provides patient information and is not a substitute for examination by an ophthalmologist.</p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 pb-6 text-xs leading-6 text-background/70 sm:px-6"><p>AI-assisted educational copy and AI-generated topic illustrations are used on this website. Images are illustrative, not documented patient outcomes or proof of a centre’s equipment. Information requires clinical and source verification.</p><p>Directory listings are not rankings or endorsements. Named practitioner profiles are withheld pending verified registration and credentials.</p></div>
      <div className="border-t border-background/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-background/55 sm:px-6 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} CataractRx. All rights reserved.</p>
          <p>Educational information only. No treatment guarantees or provider endorsements.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: Array<{ label: string; to: string }> }) {
  return <div><h3 className="text-sm font-bold uppercase text-accent">{title}</h3><ul className="mt-4 space-y-2.5">{links.map((item) => <li key={`${item.to}-${item.label}`}><Link to={item.to} className="text-sm text-background/70 transition hover:text-background">{item.label}</Link></li>)}</ul></div>;
}