import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  MapPin,
  Phone,
  Sparkles,
  ArrowRight,
  CircleHelp,
  IndianRupee,
} from "lucide-react";
import bannerAsset from "@/assets/centre-banner.png.asset.json";
import { Button } from "@/components/ui/button";
import { cities, getCityCentres, type City } from "@/lib/cities";
import type { Centre } from "@/lib/centres";
import { absoluteUrl } from "@/lib/seo";

export const Route = createFileRoute("/$city")({
  head: ({ params }) => {
    const c = cities[params.city];
    const title = c
      ? c.seoTitle ?? `Cataract Surgery in ${c.name} — FREE Evaluation & Premium Lens Upgrade`
      : "City not found";
    const desc =
      c?.intro ??
      "Advanced robotic cataract surgery with premium IOL upgrade across NCR.";
    const url = absoluteUrl(`/${params.city}`);
    return {
      meta: [
        { title },
        { name: "description", content: desc.slice(0, 160) },
        { property: "og:title", content: title },
        { property: "og:description", content: desc.slice(0, 160) },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc.slice(0, 160) },
      ],
      links: c ? [{ rel: "canonical", href: url }] : [],
      scripts: c ? [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: title,
          description: desc.slice(0, 160),
          url,
          about: { "@type": "MedicalProcedure", name: "Cataract surgery" },
          areaServed: { "@type": "City", name: c.name },
        }),
      }] : [],
    };
  },
  loader: ({ params }) => {
    const city = cities[params.city];
    if (!city) throw notFound();
    return { city, centres: getCityCentres(city) };
  },
  component: CityPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="text-3xl font-bold">City not found</h1>
      <Link to="/" className="mt-6 inline-block text-primary underline">
        Back to home
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="mt-2 text-muted-foreground">Please refresh the page or return home and try again.</p>
    </div>
  ),
});

function CityPage() {
  const { city, centres } = Route.useLoaderData() as {
    city: City;
    centres: Centre[];
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative isolate min-h-[430px] overflow-hidden border-b border-border bg-primary text-primary-foreground">
        <img src={bannerAsset.url} alt={`Cataract surgery in ${city.name}`} className="absolute inset-0 h-full w-full object-cover" width={1344} height={512} />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/25" />
        <div className="relative mx-auto flex min-h-[430px] max-w-6xl flex-col justify-end px-4 py-14 sm:px-6 sm:py-16">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-primary-foreground/75 hover:text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
          <div className="mt-6 max-w-3xl">
            <div>
              <p className="text-sm font-medium uppercase text-accent">
                Cataract Care · {city.state}
              </p>
              <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-5xl">
                Cataract Surgery in {city.name}
              </h1>
              <p className="mt-3 text-lg text-primary-foreground/90">{city.tagline}</p>
              <p className="mt-4 max-w-2xl text-primary-foreground/75">{city.intro}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <div>
              <h2 className="text-2xl font-semibold text-foreground">
                {city.established && centres.length === 0 ? `Planning cataract surgery in ${city.name}` : `Partnered eye centres in ${city.name}`}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {city.established && centres.length === 0
                  ? `Use this guide to compare treatment choices, lens categories, likely cost factors and payment routes in ${city.name}.`
                  : "Hand-picked eye hospitals offering FREE cataract evaluation and premium IOL upgrade for eligible patients."}
              </p>

              {centres.length === 0 ? (
                city.established ? <NationalCityGuide city={city} /> : (
                  <div className="mt-6 rounded-2xl border border-dashed border-border bg-card p-8 text-center">
                    <Building2 className="mx-auto h-10 w-10 text-primary" />
                    <h3 className="mt-4 text-lg font-semibold text-foreground">Network expanding in {city.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">We are onboarding leading cataract surgeons in {city.name}. Share your details on the right and our care coordinator will arrange a FREE evaluation at the closest partnered centre.</p>
                  </div>
                )
              ) : (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {centres.map((c) => (
                    <Link
                      key={c.slug}
                      to="/centres/$slug"
                      params={{ slug: c.slug }}
                      className="group flex flex-col border border-border bg-card p-5 transition hover:border-primary/50 hover:shadow-[var(--shadow-soft)]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <Building2 className="h-5 w-5" />
                        </div>
                        <h3 className="text-base font-semibold text-foreground group-hover:text-primary">
                          {c.name}
                        </h3>
                      </div>
                      <p className="mt-3 text-sm text-muted-foreground">{c.tagline}</p>
                      <div className="mt-4 space-y-1.5">
                        {c.locations
                          .filter((l) =>
                            l.address.toLowerCase().includes(city.name.toLowerCase()),
                          )
                          .map((l) => (
                            <div
                              key={l.label}
                              className="flex items-start gap-2 text-xs text-muted-foreground"
                            >
                              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                              <span>{l.address}</span>
                            </div>
                          ))}
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary">
                        View centre <ArrowRight className="h-4 w-4" />
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-foreground">
                {city.established ? `Questions to ask before surgery in ${city.name}` : "What you get with us"}
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {(city.established ? [
                  "Which tests are included before surgery?",
                  "Which exact IOL model is being recommended and why?",
                  "What is included in the written package estimate?",
                  "Is cashless approval confirmed in writing?",
                  "Who handles urgent concerns after discharge?",
                  "When are the first follow-up visits scheduled?",
                ] : [
                  "FREE comprehensive cataract evaluation",
                  "FREE premium lens upgrade* for eligible patients",
                  "Robotic laser & bladeless surgery options",
                  "Cashless mediclaim, CGHS, ECHS, DGEHS support",
                  "PSU & corporate panel assistance",
                  "Day-care surgery with quick recovery",
                ]).map((s) => (
                  <li
                    key={s}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-sm text-foreground">{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-foreground">
                {city.established ? `How to compare providers in ${city.name}` : `Why patients in ${city.name} choose us`}
              </h2>
              <ul className="mt-4 space-y-3">
                {(city.established ? [
                  "Confirm the operating surgeon and their cataract experience",
                  "Compare the same IOL model across itemised estimates",
                  "Check hospital accreditation and infection-control practices",
                  "Review realistic spectacle needs and possible visual side effects",
                ] : [
                  "Surgeon-led care across every partnered centre",
                  "Premium IOL portfolio (Tecnis, AcrySof, Zeiss)",
                  "Transparent pricing — no hidden charges",
                  "Personalised counselling on lens options",
                ]).map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-foreground">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Lead form */}
          <aside className="h-fit lg:sticky lg:top-6">
            <CityLeadForm city={city} />
          </aside>
        </div>
      </section>
    </main>
  );
}

function CityLeadForm({ city }: { city: City }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    age: "",
    area: "",
    category: "Cash",
  });

  const update =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || form.phone.trim().length < 10) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-foreground">Request received</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Thank you, {form.name.split(" ")[0]}. Our cataract care coordinator will call
          you on {form.phone} shortly and help with your cataract-care options in {city.name}.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]"
    >
      <h3 className="text-lg font-semibold text-foreground">
        {city.established ? "Request cataract guidance" : "Book FREE cataract evaluation"}
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">
        {city.established
          ? `Tell us what you need to compare in ${city.name}.`
          : `Available at our partnered centres in ${city.name}.`}
      </p>
      <div className="mt-5 space-y-4">
        <Field label="Full name">
          <input
            required
            value={form.name}
            onChange={update("name")}
            maxLength={80}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
            placeholder="Your name"
          />
        </Field>
        <Field label="Mobile number">
          <input
            required
            type="tel"
            value={form.phone}
            onChange={(e) =>
              setForm((f) => ({ ...f, phone: e.target.value.replace(/\D/g, "") }))
            }
            maxLength={10}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
            placeholder="10-digit mobile"
          />
        </Field>
        <Field label="Age">
          <input
            type="number"
            min={1}
            max={120}
            value={form.age}
            onChange={update("age")}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
            placeholder="Age in years"
          />
        </Field>
        <Field label={`Area in ${city.name} (optional)`}>
          <input
            value={form.area}
            onChange={update("area")}
            maxLength={80}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
            placeholder="e.g. Janakpuri, Sector 55"
          />
        </Field>
        <Field label="Payment category">
          <select
            value={form.category}
            onChange={update("category")}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
          >
            {["Cash", "Insurance", "CGHS", "ECHS", "DGEHS", "PSU", "Corporate"].map(
              (opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ),
            )}
          </select>
        </Field>
      </div>
      <Button
        type="submit"
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
      >
        <Phone className="h-4 w-4" /> Request callback
      </Button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        🔒 Your details are confidential. Used only for cataract consultation.
      </p>
    </form>
  );
}

function NationalCityGuide({ city }: { city: City }) {
  const guides = [
    {
      icon: IndianRupee,
      title: `Cataract surgery cost in ${city.name}`,
      text: "The final package can vary by hospital, surgeon, diagnostics, surgery method, IOL model, medicines and follow-up care. Ask for a written, itemised estimate before admission.",
    },
    {
      icon: Sparkles,
      title: "Compare lens options",
      text: "Monofocal lenses usually prioritise one distance. Toric lenses correct eligible astigmatism, while multifocal, trifocal and EDOF designs may reduce dependence on glasses for selected patients.",
    },
    {
      icon: Building2,
      title: `Choosing a surgeon and hospital in ${city.name}`,
      text: "Compare the surgeon’s cataract experience, biometry and corneal testing, infection-control standards, lens traceability, emergency support and the follow-up plan—not advertising claims alone.",
    },
    {
      icon: CircleHelp,
      title: "Insurance and cashless checks",
      text: `Confirm whether the ${city.name} hospital and surgeon are currently in network, then check waiting periods, sub-limits, room eligibility, consumables and pre-authorisation requirements with the insurer or TPA.`,
    },
  ];

  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {guides.map(({ icon: Icon, title, text }) => (
        <article key={title} className="border border-border bg-card p-5">
          <Icon className="h-6 w-6 text-primary" />
          <h3 className="mt-4 font-semibold text-foreground">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
        </article>
      ))}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-foreground">{label}</span>
      {children}
    </label>
  );
}
