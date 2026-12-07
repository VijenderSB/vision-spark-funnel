# Redesign roadmap

## Inner-page banners
- [x] Add the supplied illustration to missing inner-page banners, preserve assigned photos, lighten overlays and verify desktop/mobile rendering.

## Forum education
- [x] Store all ten existing FAQs with answers, source links and caveats as separate editorial database records; preserve visitor verification and moderation safeguards.
- [x] Add three source-linked patient experience summaries (including one explicitly unverified community account) and ten medically cautious cataract FAQs, separate from visitor posts.
- [x] Fill the FORUM menu with overview, patient experiences and FAQ pages; preserve existing discussions, moderation and enquiry forms.
- [x] Verify public pages, source links and menu/FAQ interactions; existing publication safeguard tests pass.

## FIND CARE directory
- [x] Research real Indian eye hospitals, clinics and surgeons from official provider sources; label branch vs provider-level technology evidence and unverified credentials.
- [x] Build /find-care with intersecting city, technology and name filters and separate surgeon view; connect header, footer and sitemap without removing existing pages.
- [x] Verify source attribution, filter tests and real directory interactions on desktop and mobile; preserve sitewide screening enquiries and exact footer disclaimer.
- [ ] Decide whether to launch the directory — currently hidden from header, footer and sitemap via FIND_CARE_ENABLED in src/lib/site-features.ts; /find-care itself stays live and reachable by direct URL.


## Screening enquiry forms
- [x] Add a screening request box to every page and to the right side of the home banner; preserve existing forms.
- [x] Validate and store age and screening requests; verify a real submission and phone/desktop layouts (6 validation tests pass).
- [ ] Verify private admin enquiry list end-to-end — blocked on an existing signed-in admin account; no auth users exist. Submissions are accessible now through Cloud → Database → lead_enquiries.
- [ ] Owner email notifications — blocked on a paid plan, verified owned email domain and owner email address; stored enquiries work without email.

## FLACS technology directory
- [x] Add verified manufacturer equipment images with source credits to all seven system pages; all images load, desktop/mobile layouts fit, catalogue tests pass and build is clean.
- [x] Research manufacturer-documented FLACS systems, companies and technology categories with source links and limitations; distinguish LENSAR from Alcon following the March 2026 merger termination.
- [x] Create seven system pages, five company pages, five technology pages and a comparison matrix linked from the existing technology page.
- [x] Add all 18 new pages to the sitemap; verify every page, search/company/technology/reset filters, phone/desktop layouts and five catalogue tests; build clean.

## Medical communication review
- [x] Replace promotional claims, incentives, testimonials and misleading enquiry confirmations while preserving URLs and assigned educational imagery.
- [x] Review shared content, metadata, lens/centre/location pages and public forum presentation.
- [x] Verify representative pages and document remaining official-source/legal, factual and operational checks.
- [ ] Full-compliance sign-off — blocked on qualified medical/legal review, verified provider credentials and image safeguards, operational privacy/retention decisions and real forum email delivery (see medical-communication-review.md).

- [x] Phase 1: shared visual system, header, footer, banners, and global forum placement
- [x] Phase 2: home page and primary patient journeys
- [x] Phase 3: cataract education, lens, technology, and insurance pages
- [x] Phase 4: manufacturer, brand, centre, city, and micro-location templates
- [x] Phase 5: forum, verification, auth, and moderation presentation
- [x] Phase 6: metadata, sitemap, accessibility, responsive, and end-to-end verification

# CataractRx launch migration

- [x] Inventory current CataractRx URLs and owned IOL images
- [x] Map legacy URLs to retained pages or permanent redirects
- [x] Assign owned product images to matching manufacturer and IOL pages
- [x] Change canonical URLs, social metadata, sitemap, and robots to www.cataractrx.com
- [x] Verify legacy redirects, image rendering, and key pages before domain cutover

## Cutover blockers

- [x] Rebuild 97 established city pages before changing the domain, preserving every flat legacy URL.
- [x] Rebuild the legacy testimonials page and consolidate its individual thin story URLs into it.
- [x] Cover all 94 Google-indexed CataractRx URLs: 5 new pages (/blog, /faq, /what-is-cataract, /what-causes-cataracts-and-the-different-types-you-should-know, /vision-problems-with-cataracts), Panipat & Tiruchirappalli city pages (99 national cities), 53 permanent redirects for article URLs. Verified 94/94 resolve with 200.
