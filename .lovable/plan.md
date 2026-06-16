## What we'll build

A patient discussion forum focused on cataract concerns (especially IOL prices), reachable from every page.

### 1. Posting model — anonymous (name + mobile)
- Posters enter **name, mobile, city, message** (same trust pattern as the existing IOL price enquiry).
- Server-side rate limiting per mobile + fingerprint (mirrors `submitIolPriceEnquiry`).
- Mobile number is stored but **never displayed publicly** — only the name + city shows on the post.
- Honeypot + min-time-on-form anti-bot, same as existing forms.

### 2. Discussion structure — per-IOL & per-centre threads (auto-attached)
Each discussion thread is tied to a "scope":
- `iol_brand` (e.g. Tecnis Symfony) — auto-linked from `/iol-brands/$brand`
- `iol_manufacturer` (e.g. J&J) — auto-linked from `/iol-manufacturers/$manufacturer`
- `centre` — auto-linked from `/centres/$slug`
- `location` — auto-linked from `/locations/$location` and `/$city`
- `general` — fallback for the standalone forum page

When a patient posts from an IOL/centre page, the post automatically lands in that page's thread. The same thread is shown inline on that page and on the central `/forum` index.

### 3. Surfaces
- **`/forum`** — full forum page. Lists threads grouped by category (IOLs, Centres, General). Click → thread detail with all replies + reply box.
- **`/forum/$scopeType/$scopeSlug`** — thread detail page.
- **Floating widget** — bottom-right "Discuss prices 💬" button on every page (added in `__root.tsx`). Opens a side sheet showing the current page's thread (if scoped) + recent activity + quick post form.
- **Header link** to `/forum` so it's reachable from main nav too.

### 4. Admin moderation
- Lovable Cloud auth (email/password) — single sign-in at `/auth`.
- `user_roles` table + `has_role()` security-definer function + `app_role` enum (`admin`, `user`) — follows the standard pattern, not stored on profile.
- `/admin/forum` (under `_authenticated`, gated by admin role) — list posts, hide/unhide, delete, see reporter count + reported posts at the top.
- Public "Report" button on each post increments a counter (rate-limited per fingerprint).
- Posts default to **published**; admin can `hide` to remove from public view.

### 5. Database (one migration)
```
app_role enum: 'admin' | 'user'
user_roles(user_id, role)                          + has_role() SECURITY DEFINER
forum_threads(scope_type, scope_slug, title, slug) unique(scope_type, scope_slug)
forum_posts(thread_id, parent_id, author_name, author_mobile, author_city,
            body, status['published'|'hidden'], reports_count, fingerprint)
forum_reports(post_id, fingerprint)                unique(post_id, fingerprint)
```
RLS:
- `forum_threads`: anon + authenticated SELECT (public read).
- `forum_posts`: anon + authenticated SELECT where `status='published'`; admins SELECT all. No public INSERT — writes go through server functions with service role.
- `user_roles`, `forum_reports`: locked to admin / service role.
- All public mutations (create post, report) go through `createServerFn` with rate-limiting, validation (Zod), and `supabaseAdmin` writes.

### 6. Files

**New**
- `supabase/migrations/...sql` — schema above.
- `src/lib/forum.functions.ts` — `listThreads`, `getThread`, `createPost`, `reportPost`.
- `src/lib/forum-admin.functions.ts` — `listAllPostsAdmin`, `setPostStatus`, `deletePost` (require `requireSupabaseAuth` + admin check).
- `src/lib/forum-scope.ts` — maps current pathname → `{scopeType, scopeSlug, title}`.
- `src/components/ForumPostForm.tsx` — shared anonymous post form.
- `src/components/ForumThreadView.tsx` — shared thread + replies renderer (used on `/forum/...` and inline on IOL/centre pages later if wanted).
- `src/components/ForumWidget.tsx` — floating bottom-right button + Sheet panel.
- `src/routes/forum.tsx` + `src/routes/forum.index.tsx` — index listing.
- `src/routes/forum.$scopeType.$scopeSlug.tsx` — thread page.
- `src/routes/auth.tsx` — sign-in / sign-up (email + password, no Google to avoid extra config churn).
- `src/routes/_authenticated/route.tsx` — managed auth gate (if not present).
- `src/routes/_authenticated/admin.forum.tsx` — moderation dashboard.

**Edited**
- `src/routes/__root.tsx` — mount `<ForumWidget />`.
- `src/components/Header.tsx` — add "Forum" nav link.
- `src/start.ts` — ensure `attachSupabaseAuth` middleware is registered (needed for admin server fns).

### 7. Out of scope (for this first cut)
- No email/SMS notifications.
- No edit/delete by the original poster (admin only) — keeps anonymous flow simple.
- No likes/voting.
- No rich text — plain text + line breaks only, escaped on render.
- No inline thread embed inside IOL/centre pages yet — only the floating widget surfaces the page's thread there. Can add inline embed in a follow-up.

### Notes
- The first admin user: after deploying, sign up at `/auth`, then I'll run a one-time insert to grant your account the `admin` role (you'll tell me the email).
- All schema changes go through one migration; you'll see the SQL for approval first.
