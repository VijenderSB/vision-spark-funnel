import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import bannerAsset from "@/assets/centre-banner.png.asset.json";
import { useState } from "react";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  MapPin,
  Phone,
  Clock,
  Sparkles,
  Star,
  UserRound,
  Quote,
} from "lucide-react";
import { centres, type Centre } from "@/lib/centres";
import { absoluteUrl } from "@/lib/seo";

export const Route = createFileRoute("/centres/$slug")({
  head: ({ params }) => {
    const c = centres[params.slug];
    const title = c ? `${c.name} — Cataract & Eye Care` : "Eye Centre";
    const desc = c?.tagline ?? "Partnered eye hospital offering advanced cataract and eye care.";
    const url = absoluteUrl(`/centres/${params.slug}`);
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
      ],
      links: c ? [{ rel: "canonical", href: url }] : [],
      scripts: c ? [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalClinic",
          name: c.name,
          description: c.about,
          url,
          medicalSpecialty: "Ophthalmology",
          telephone: c.locations[0]?.phone,
          address: c.locations.map((location) => ({
            "@type": "PostalAddress",
            streetAddress: location.address,
            addressCountry: "IN",
          })),
        }),
      }] : [],
    };
  },
  loader: ({ params }) => {
    const centre = centres[params.slug];
    if (!centre) throw notFound();
    return { centre };
  },
  component: CentrePage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="text-3xl font-bold">Centre not found</h1>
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

function CentrePage() {
  const { centre } = Route.useLoaderData() as { centre: Centre };

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="border-b border-border bg-gradient-to-b from-primary/5 to-background">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
          <div className="mt-6 flex flex-col items-start gap-6 lg:flex-row lg:items-center">
            <div className="flex-1">
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Building2 className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-sm font-medium uppercase tracking-wide text-primary">
                    Partnered Eye Hospital
                  </p>
                  <h1 className="mt-2 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
                    {centre.name}
                  </h1>
                  <p className="mt-3 text-lg text-muted-foreground">{centre.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {centre.locations.map((l) => (
                      <span
                        key={l.label}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground"
                      >
                        <MapPin className="h-3.5 w-3.5 text-primary" /> {l.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full shrink-0 overflow-hidden rounded-2xl lg:w-[420px]">
              <img
                src={bannerAsset.url}
                alt={`${centre.name} banner`}
                className="h-48 w-full object-cover sm:h-56 lg:h-48"
                width={1344}
                height={512}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <div>
              <h2 className="text-2xl font-semibold text-foreground">About the centre</h2>
              <p className="mt-3 text-muted-foreground">{centre.about}</p>
              <p className="mt-4 text-muted-foreground">{centre.description}</p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-foreground">Services offered</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {centre.services.map((s) => (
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
              <h2 className="text-2xl font-semibold text-foreground">Why choose us</h2>
              <ul className="mt-4 space-y-3">
                {centre.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-foreground">{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Doctor profile */}
            <div>
              <h2 className="text-2xl font-semibold text-foreground">Meet the surgeon</h2>
              <div className="mt-4 rounded-2xl border border-border bg-card p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  {centre.doctor.image ? (
                    <img
                      src={centre.doctor.image}
                      alt={centre.doctor.name}
                      className="h-32 w-32 shrink-0 rounded-2xl object-cover"
                    />
                  ) : (
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <UserRound className="h-10 w-10" />
                    </div>
                  )}
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{centre.doctor.name}</h3>
                    <p className="text-sm font-medium text-primary">{centre.doctor.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {centre.doctor.qualifications} · {centre.doctor.experience} experience
                    </p>
                    <p className="mt-3 text-muted-foreground">{centre.doctor.bio}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonials */}
            <div>
              <h2 className="text-2xl font-semibold text-foreground">What patients say</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {centre.testimonials.map((t) => (
                  <div
                    key={t.name}
                    className="rounded-2xl border border-border bg-card p-5"
                  >
                    <Quote className="h-5 w-5 text-primary" />
                    <p className="mt-3 text-sm text-foreground">"{t.quote}"</p>
                    <div className="mt-4 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-foreground">{t.name}</p>
                        <p className="text-xs text-muted-foreground">{t.location}</p>
                      </div>
                      <div className="flex gap-0.5">
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Locations */}
            <div>
              <h2 className="text-2xl font-semibold text-foreground">Our locations</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {centre.locations.map((l) => (
                  <div key={l.label} className="rounded-2xl border border-border bg-card p-5">
                    <p className="text-sm font-semibold text-primary">{l.label}</p>
                    <div className="mt-3 space-y-2 text-sm">
                      <div className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span className="text-muted-foreground">{l.address}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <a
                          href={`tel:${l.phone.replace(/\s+/g, "")}`}
                          className="text-foreground hover:text-primary"
                        >
                          {l.phone}
                        </a>
                      </div>
                      <div className="flex items-start gap-2">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span className="text-muted-foreground">{l.hours}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Appointment lead form */}
          <aside className="h-fit lg:sticky lg:top-6">
            <AppointmentForm centre={centre} />
          </aside>
        </div>
      </section>
    </main>
  );
}

function AppointmentForm({ centre }: { centre: Centre }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    location: centre.locations[0]?.label ?? "",
    message: "",
  });

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !/^[0-9+\s-]{7,15}$/.test(form.phone.trim())) return;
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
          Thank you, {form.name.split(" ")[0]}. Our team at {centre.name} ({form.location}) will
          call you on {form.phone} within the next few hours to schedule your free evaluation.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]"
    >
      <h3 className="text-lg font-semibold text-foreground">Book a free evaluation</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Share your details and our care team will get in touch.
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
        <Field label="Phone">
          <input
            required
            type="tel"
            value={form.phone}
            onChange={update("phone")}
            maxLength={15}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
            placeholder="+91 98xxxxxxxx"
          />
        </Field>
        <Field label="Email (optional)">
          <input
            type="email"
            value={form.email}
            onChange={update("email")}
            maxLength={120}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
            placeholder="you@example.com"
          />
        </Field>
        {centre.locations.length > 1 && (
          <Field label="Preferred location">
            <select
              value={form.location}
              onChange={update("location")}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
            >
              {centre.locations.map((l) => (
                <option key={l.label} value={l.label}>
                  {l.label}
                </option>
              ))}
            </select>
          </Field>
        )}
        <Field label="Message (optional)">
          <textarea
            value={form.message}
            onChange={update("message")}
            maxLength={500}
            rows={3}
            className="w-full resize-none rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
            placeholder="Tell us about your symptoms or preferred timing"
          />
        </Field>
      </div>
      <button
        type="submit"
        className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
      >
        Request callback
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Or call us directly at{" "}
        <a
          href={`tel:${centre.locations[0].phone.replace(/\s+/g, "")}`}
          className="font-medium text-primary"
        >
          {centre.locations[0].phone}
        </a>
      </p>
    </form>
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
