# Cataract Upgrade redesign plan

## Objective

Modernize the existing website using CataractRx only as a structural reference, while preserving every current public URL, the specific content already written for each page, the current page-to-image assignments, forum functionality, enquiry forms, and search visibility.

The result will remain an original Cataract Upgrade design and will not copy CataractRx branding, wording, testimonials, prices, claims, or images.

## Reference findings

Useful ideas to adapt from CataractRx:
- Clear patient journeys for cataract education, IOL selection, technology, insurance, locations, and treatment planning.
- Strong first-screen hierarchy with one primary action.
- Scannable lens comparisons, benefit summaries, FAQs, trust evidence, and next-step links.
- Topic clusters that connect overview pages to detailed pages.

Ideas not to copy:
- Aggressive discounts, countdown-style urgency, unsupported superlatives, or guaranteed outcomes.
- Dense, repetitive keyword copy and near-duplicate location content.
- Crowded pricing cards or claims such as “completely glasses-free” without clinical qualification.
- Reference-site assets, testimonials, contact details, or brand presentation.

## URL and content preservation

No current public URL will be renamed or removed.

| Current URL group | Content and imagery to retain | Planned presentation improvement |
|---|---|---|
| `/` | Current offer, eligibility content, forms, technology/lens sections, family image, IOL images, and current main image | Reorder into a calmer patient journey: understand the offer, compare choices, confirm eligibility, review trust information, then enquire |
| `/about-cataract` and its symptoms, causes, diagnosis, and treatment pages | Existing medical copy and each topic-specific banner | Apply one consistent educational layout with contents navigation, readable sections, clinical notes, related pages, and clear next steps |
| `/lens-options` | All current IOL types, manufacturers, brands, materials, features, benefits, and lens banner | Improve comparison tables, filters/anchors, decision guidance, and links to every manufacturer and brand page |
| `/iol-manufacturers/{manufacturer}` | Existing manufacturer data and rotating manufacturer banners | Create a consistent manufacturer overview with brand directory, comparison cues, disclaimer, and price enquiry action |
| `/iol-brands/{brand}` | Existing per-brand data, assigned lens-topic banners, and Price of IOL form | Present material, lens type, features, benefits, suitability questions, related brands, and enquiry action in a more legible hierarchy |
| `/cataract-technologies` | Current technology content and uploaded surgery-equipment banner | Organize standard, laser, and robotic options into a neutral comparison and a clear treatment timeline |
| `/cashless-mediclaim` | Existing insurer list, schemes, documents, approval process, form, and mediclaim banner | Make policy checks, exclusions, documents, and approval steps easier to scan without implying guaranteed approval |
| `/{city}` | Existing city-specific copy, centres, FAQs, structured data, and operating-room image | Use a consistent local-care layout with genuinely city-specific information and linked nearby centres |
| `/locations/{location}` | Existing micro-location copy, FAQs, nearby centres, and operating-room image | Standardize local navigation, centre cards, eligibility guidance, and location-specific FAQs |
| `/centres/{slug}` | Existing centre details, doctor details/photos, address, services, and centre image | Improve centre identity, surgeon information, facilities, coverage, directions/contact actions, and related local links |
| `/forum` and `/forum/{scopeType}/{scopeSlug}` | Existing 99 seeded discussions, posting, email verification, reports, and page-context threads | Improve browsing by topic, discussion readability, verification status, report action, and mobile posting flow |
| `/forum/verify/{token}`, `/auth`, `/admin/forum` | Existing verification, sign-in, role checks, and moderation behavior | Visual alignment only; keep security and access behavior unchanged |
| Legal pages | Existing legal wording and legal banner | Improve typography and section navigation only |
| `/sitemap.xml` | Existing indexable URL coverage | Keep all retained URLs indexed and verify generated entries after each phase |

## Implementation phases

### Phase 1 — Shared visual system and navigation
- Refine typography, spacing, color roles, buttons, focus states, and section rhythm for a calm, trustworthy medical-information style.
- Rework the header into clear groups: Cataract, Lens Options, Technology, Insurance, Centres/Locations, and Forum.
- Balance the footer against the header, retaining all valid links.
- Preserve the global patient-forum button and make sure it does not cover page actions on mobile.
- Keep the current page-specific images; improve crops, overlays, text contrast, and accessible alternative text.

### Phase 2 — Home and primary patient journeys
- Restructure the home page around one primary action and supporting pathways for lens choice, insurance, technology, locations, and the forum.
- Retain current copy and imagery, editing only presentation and small clarity issues unless new copy is explicitly approved.
- Keep existing form fields, validation, bot protection, and data handling unchanged.
- Surface factual trust information only; do not invent patient counts, accreditations, prices, or outcomes.

### Phase 3 — Cataract education and decision support
- Redesign the shared cataract guide layout once, then apply it consistently across all five existing cataract URLs.
- Improve lens and technology comparison layouts for accessibility on phones and desktops.
- Add contextual links among diagnosis, treatment, technology, IOL, insurance, and forum discussions without creating duplicate pages.

### Phase 4 — Manufacturer, brand, centre, city, and micro-location templates
- Standardize each dynamic page family so all existing slugs inherit the new design without URL changes.
- Retain every current manufacturer, brand, centre, doctor, city, location, and assigned image.
- Keep the existing rotating IOL banner behavior unless later replaced by a fixed brand-specific image set.
- Preserve each page’s unique title, description, canonical URL, structured data, FAQs, and relevant discussion scope.

### Phase 5 — Forum and protected areas
- Improve the forum index around the five seeded topic groups and make recent activity easier to scan.
- Refine thread pages, replies, verification prompts, and reporting while preserving privacy controls and moderation behavior.
- Align sign-in and moderation screens visually without changing role checks or protected access.

### Phase 6 — SEO, accessibility, and final verification
- Keep current URLs, canonical tags, metadata, structured data, robots rules, and sitemap coverage intact.
- Correct the production site address used by canonical tags and structured data before launch.
- Check headings, keyboard navigation, focus visibility, form labels, contrast, image descriptions, and readable tap targets.
- Test every static route plus representative city, location, centre, manufacturer, brand, forum, verification, and admin routes on desktop and mobile.
- Confirm enquiry submission, forum posting/verification, reporting, and moderation continue to work end to end.
- Run broken-link, missing-image, console, runtime, and preview-health checks before publishing.

## Important dependencies and safeguards

- The footer currently contains placeholder phone/contact information. It should not be promoted more prominently until real details are supplied.
- Testimonials, patient numbers, package prices, insurer acceptance, and clinical outcome claims will remain unchanged unless verified source material is provided.
- New blog, standalone FAQ, contact, package, or treatment-planning URLs are not part of this first redesign because the requirement is to retain and improve the existing URL set.
- The redesign will be implemented phase by phase so high-traffic pages can be reviewed before applying the same system to all dynamic pages.

## Acceptance criteria

- Every current public URL continues to resolve at the same address.
- Every page retains its intended subject matter and current assigned image.
- No reference-site wording, branding, media, testimonials, or pricing is copied.
- Header, footer, page actions, enquiry forms, and forum work on mobile and desktop.
- Dynamic city, location, centre, manufacturer, and brand pages remain individually indexable.
- No broken links, missing images, build errors, serious accessibility failures, or regressions in enquiry/forum workflows remain.
