# Deploying CataractRx

The site is a TanStack Start app (React + Vite + Nitro). Pages render on the
server and the enquiry forms post to server code, so it needs **Node.js hosting**
(Hostinger "Web App", a VPS, or any Node host). A plain static `public_html`
upload does not work.

- Production address: `https://www.cataractrx.com`
- Database and sign-in: Supabase project `ttelcnupjcpugxmzwewl` (Singapore)

---

## 1. Build

Requires Node.js 22+ and Bun.

```bash
bun install
bun run build
```

The build writes a self-contained Node server to `.output/` (it carries its own
`node_modules`). The default target is `node-server`; set `NITRO_PRESET` to build
for another host.

The two `VITE_*` values in `.env` are baked into the browser code at build time,
so they must point at the right Supabase project **before** building.

## 2. Package for Hostinger

Hostinger only needs `.output/` and a small `package.json`:

```json
{
  "name": "cataractrx",
  "private": true,
  "type": "module",
  "main": ".output/server/index.mjs",
  "engines": { "node": ">=22" },
  "scripts": {
    "build": "echo 'Already built'",
    "start": "node .output/server/index.mjs"
  }
}
```

Zip `.output/` together with that `package.json` (files at the zip root).

## 3. Hostinger Web App

hPanel → **Websites → Create site → Web App** → upload the zip.

| Setting | Value |
| --- | --- |
| Node version | 22.x |
| Build command | `npm run build` (no-op, already built) |
| Start command | `npm start` (entry `.output/server/index.mjs`) |

Environment variables (server, read at run time):

| Name | Purpose |
| --- | --- |
| `SUPABASE_URL` | `https://ttelcnupjcpugxmzwewl.supabase.co` |
| `SUPABASE_PUBLISHABLE_KEY` | Public key (same as in `.env`) |
| `SUPABASE_SERVICE_ROLE_KEY` | Secret key from Supabase → Project Settings → API Keys. Used by the enquiry forms and admin pages. Never put it in `.env` or the browser. |
| `OPENAI_API_KEY`, `OPENAI_MODEL` | Only if the AI lens guide is switched on (see below) |

To update the site: rebuild, re-zip, upload the zip again and redeploy.
Changing environment variables alone does not change the code.

## 4. Supabase

- Schema: run `supabase/migrations/*.sql` then `drizzle/migrations/*.sql` in
  filename order (SQL Editor), or a combined script made from them.
- Authentication → URL Configuration: Site URL `https://www.cataractrx.com`,
  redirect URLs `https://www.cataractrx.com/**`.
- Admin access: sign up at `/auth`, confirm the email, then in SQL Editor:

  ```sql
  INSERT INTO public.user_roles (user_id, role)
  SELECT id, 'admin' FROM auth.users WHERE email = 'you@example.com';
  ```

- The free plan pauses a project after 7 days without activity. Consider Pro
  for a live lead-capture site.

## 5. Feature switches

`src/lib/site-features.ts` holds on/off switches for sections that are built but
hidden: Find Care, Eye Centres, the patient forum and the AI lens guide. Flip a
value to `true`, rebuild and redeploy to show that section.

The AI lens guide calls OpenAI directly and needs `OPENAI_API_KEY` and
`OPENAI_MODEL` set on the server before it is switched on.

## Check after each deploy

- [ ] Home page banner and images load
- [ ] A screening enquiry from the home page appears in `lead_enquiries`
- [ ] A lens-price enquiry saves
- [ ] Admin sign-in at `/auth` works and `/admin/forum` lists enquiries
- [ ] Main guide pages and city pages open; `/sitemap.xml` loads
- [ ] No console errors or failed network requests

## Aditi chatbot (AI Cataract Care Assistant)

Code: `src/components/aditi/` (widget), `src/lib/aditi/` (engine, phone validation, server functions).
Chat leads are saved in the existing `lead_enquiries` table with `source = 'aditi_chat'`.

1. **Database (one time):** run `drizzle/migrations/0008_aditi_chat_enquiries.sql` in Supabase → SQL Editor.
   It adds nullable chat columns and relaxes `name`/`city` for chat rows only; website-form rows are unchanged.
2. **Required env (already set):** `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.
3. **Optional env:**
   - `OPENAI_API_KEY` + `OPENAI_MODEL` (or `ADITI_OPENAI_MODEL`, e.g. `gpt-4o-mini`): lets Aditi phrase answers to free-text questions.
     Without it, Aditi uses built-in answers; quick replies and lead capture work either way.
   - `LEAD_NOTIFY_WEBHOOK_URL` (https only): POSTs `{event, enquiry_id, phone, topic, source_path, created_at}` when a chat enquiry is created
     (e.g. a Google Apps Script, Zapier or Make webhook that emails/WhatsApps the counselling team). Off when unset.
4. **Reading leads:** Supabase → Table Editor → `lead_enquiries`, filter `source = aditi_chat`, sort by `created_at`.

Behaviour: the enquiry is created as soon as a valid phone number + ticked consent is submitted, then the same row
is updated (via a hashed per-chat token, valid 24 h) as age, mediclaim, insurer/panel, location, name and cataract
status are answered. Rate limits: 6 enquiries/hour per device, 3/hour per number; 25 AI answers per 10 min per device.

### Lead emails (all leads: Aditi chat + website forms)
Sent via Hostinger SMTP from the `noreply@transesstechnologies.com` mailbox. Set in Hostinger → Web App → Environment variables:
- `SMTP_PASS` = password of the noreply@transesstechnologies.com mailbox (required)
- `LEAD_EMAIL_TO` = recipient address(es), comma-separated (required)
- optional: `LEAD_EMAIL_FROM` (default noreply@transesstechnologies.com), `SMTP_HOST` (smtp.hostinger.com), `SMTP_PORT` (465), `SMTP_USER` (= from)
If either required value is missing, leads are still saved but no email is sent.
