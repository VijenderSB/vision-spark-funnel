import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { centreList } from "@/lib/centres";
import { cityList } from "@/lib/cities";
import { allLocalities, localityPath } from "@/lib/micro-locations";
import { iolBrandList, iolManufacturers } from "@/lib/iol-catalogue";
import { SITE_URL } from "@/lib/seo";
import { flacsSystems, flacsCompanies, flacsTechnologies } from "@/lib/flacs-catalogue";
import { EYE_CENTRES_ENABLED, FIND_CARE_ENABLED, FORUM_ENABLED } from "@/lib/site-features";


type SitemapEntry = {
  path: string;
  changefreq: "weekly" | "monthly" | "yearly";
  priority: string;
};

const staticEntries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/about-cataract", changefreq: "monthly", priority: "0.9" },
  { path: "/about-cataract/symptoms", changefreq: "monthly", priority: "0.8" },
  { path: "/about-cataract/causes-risk-factors", changefreq: "monthly", priority: "0.8" },
  { path: "/about-cataract/diagnosis", changefreq: "monthly", priority: "0.8" },
  { path: "/about-cataract/treatment", changefreq: "monthly", priority: "0.8" },
  { path: "/lens-options", changefreq: "monthly", priority: "0.9" },
  { path: "/cataract-technologies", changefreq: "monthly", priority: "0.9" },
  { path: "/flacs-systems", changefreq: "monthly", priority: "0.8" },
  { path: "/cashless-mediclaim", changefreq: "monthly", priority: "0.9" },
  ...(FIND_CARE_ENABLED ? [{ path: "/find-care", changefreq: "monthly", priority: "0.9" } as SitemapEntry] : []),
  ...(FORUM_ENABLED ? [
    { path: "/forum", changefreq: "weekly", priority: "0.7" },
    { path: "/forum/patient-stories", changefreq: "monthly", priority: "0.7" },
    { path: "/forum/faqs", changefreq: "monthly", priority: "0.7" },
  ] as SitemapEntry[] : []),
  { path: "/cataract-surgery-cities", changefreq: "weekly", priority: "0.8" },
  { path: "/blog", changefreq: "weekly", priority: "0.8" },
  { path: "/faq", changefreq: "monthly", priority: "0.8" },
  { path: "/what-is-cataract", changefreq: "monthly", priority: "0.8" },
  { path: "/what-causes-cataracts-and-the-different-types-you-should-know", changefreq: "monthly", priority: "0.8" },
  { path: "/vision-problems-with-cataracts", changefreq: "monthly", priority: "0.8" },
  { path: "/testimonials", changefreq: "monthly", priority: "0.7" },
  { path: "/privacy-policy", changefreq: "yearly", priority: "0.2" },
  { path: "/terms-of-service", changefreq: "yearly", priority: "0.2" },
  { path: "/disclaimer", changefreq: "yearly", priority: "0.2" },
];

function escapeXml(value: string) {
  return value.replace(/[<>&'\"]/g, (character) => {
    const entities: Record<string, string> = {
      "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;",
    };
    return entities[character] ?? character;
  });
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          ...staticEntries,
          ...flacsSystems.map((system) => ({ path: `/flacs-systems/${system.slug}`, changefreq: "monthly" as const, priority: "0.7" })),
          ...flacsCompanies.map((company) => ({ path: `/flacs-companies/${company.slug}`, changefreq: "monthly" as const, priority: "0.7" })),
          ...flacsTechnologies.map((technology) => ({ path: `/flacs-technologies/${technology.slug}`, changefreq: "monthly" as const, priority: "0.7" })),
          ...cityList.map((city) => ({ path: `/${city.slug}`, changefreq: "weekly" as const, priority: "0.8" })),
          ...(EYE_CENTRES_ENABLED ? centreList : []).map((centre) => ({ path: `/centres/${centre.slug}`, changefreq: "monthly" as const, priority: "0.8" })),
          ...allLocalities.map((location) => ({ path: localityPath(location), changefreq: "monthly" as const, priority: "0.7" })),
           ...iolManufacturers.map((manufacturer) => ({ path: `/iol-manufacturers/${manufacturer.slug}`, changefreq: "monthly" as const, priority: "0.8" })),
           ...iolBrandList.map((brand) => ({ path: `/iol-brands/${brand.slug}`, changefreq: "monthly" as const, priority: "0.7" })),
        ];
        const urls = entries.map((entry) => [
          "  <url>",
          `    <loc>${escapeXml(`${SITE_URL}${entry.path}`)}</loc>`,
          `    <changefreq>${entry.changefreq}</changefreq>`,
          `    <priority>${entry.priority}</priority>`,
          "  </url>",
        ].join("\n"));
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...urls,
          "</urlset>",
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=3600",
          },
        });
      },
    },
  },
});