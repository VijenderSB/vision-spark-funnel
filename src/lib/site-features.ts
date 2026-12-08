// Feature switches for sections that are built but not yet live for visitors.
// Flip a value to true to show the section again — the pages stay reachable by direct URL either way.

// Care directory (/find-care): listings and search are complete, but the owner has
// not decided whether to launch it, so it is hidden from navigation.
export const FIND_CARE_ENABLED = false;

// Eye-centre listings (/centres/*): the site is a neutral awareness resource, so centre
// listings are hidden from navigation, city/area pages, home page and sitemap.
export const EYE_CENTRES_ENABLED = false;

// Patient forum (/forum/*): hidden by the owner until there is a need for it. While false,
// forum links, the floating forum button and sitemap entries are removed, and /forum/* pages
// redirect to the home page. The admin page (/admin/forum) stays available for enquiries.
export const FORUM_ENABLED = false;

// AI lens discussion guide on /lens-options. It calls
// OpenAI directly and needs OPENAI_API_KEY and OPENAI_MODEL set on the server before switching it on.
export const LENS_AI_GUIDE_ENABLED = false;

// Admin area (/auth sign-in and /admin/*): switched off while the site is purely informational.
// While false, those addresses redirect to the home page and every admin server action refuses
// to run. Enquiries still save; read them in Supabase -> Table Editor -> lead_enquiries.
export const ADMIN_ENABLED = false;
