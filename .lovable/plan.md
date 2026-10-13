# Plan: cover the 58 Google-indexed CataractRx addresses before the domain swap

Goal: every address Google has indexed for www.cataractrx.com must open a real page (or forward permanently to one) on the new site, so no rankings or visitors are lost when the domain switches later. The domain swap itself is NOT part of this plan.

## Approach

Two treatments, chosen per address:

1. **New real page** — where the old address deserves its own content and no close match exists:
   - `/blog/` → a patient-education article index listing all guides (real page, SEO-head, links to existing education pages)
   - `/faq/` → a general cataract FAQ page (eligibility, surgery, lenses, insurance, recovery)
   - `/what-is-cataract/`, `/what-causes-cataracts-and-the-different-types-you-should-know/`, `/vision-problems-with-cataracts/` → dedicated education pages (these are core topics, worth real pages)
   - `/tecnis-puresee-iol/`, `/tecnis-eyhance-iol/`, `/tecnis-synergy-optiblue-iol/`, `/luxgood-iol/` → check against the lens catalogue; add missing brands or forward to the closest brand page

2. **Permanent (301) forward** to the closest existing page — for article-style addresses whose topic already has a home:
   - Lens comparison/review articles (TECNIS Synergy review, Eyhance vs PureSee, EDOF night vision, monofocal/multifocal/trifocal, etc.) → the matching `/iol-brands/...` page or the relevant section of `/lens-options`
   - Technology articles (FLACS, robotic vs traditional, AI in cataract surgery, does FLACS hurt, modern technologies) → `/cataract-technologies`
   - Cost articles (Delhi cost guides) → `/cataract-surgery-cost` (or the Delhi city page where more specific)
   - City articles (Noida ×3, Gurugram ×2, Panipat, Delhi locals guide, Tiruchirappalli) → the matching city page
   - Pre-surgery articles (tests, medical history, medication planning, eye evaluation, procedure) → the cataract guide / preparation section
   - WordPress system addresses (`/category/cataract-lens-iol/`, `/tag/best-eye-lenses-for-cataract-surgery/`, `/front-page-layout/`) → `/lens-options` / home

## Implementation

- **Content source:** fetch each indexed address from the live www.cataractrx.com site (user-owned) and read its actual headings, text and structure. New real pages reuse that content, rewritten into the new design and kept factual/educational; forwarded addresses are matched to the closest existing page by their real topic, not guessed from the slug.
- Extend `src/lib/legacy-redirects.ts` with the full 58-address mapping (it already powers the 301 middleware in `src/server.ts`); create the handful of new route files for the real pages listed above, each with its own SEO head (title, description, canonical to www.cataractrx.com).
- All new page wording stays factual and educational (no promotional claims, per the compliance rules); retired promotional articles forward to neutral guides rather than reappearing.
- Add the new real pages to the sitemap; forwarded addresses stay out of it (correct SEO practice).

## Verification

- Re-run the Playwright check against all 94 indexed addresses: expect 94/94 to end on a real page (200), none on page-not-found.
- Confirm build is clean and spot-check the new pages visually.
