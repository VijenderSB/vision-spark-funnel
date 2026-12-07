# Running CataractRx on your own server

This site is a TanStack Start app (React + Vite + Nitro). It needs a server that
runs Node.js — a plain "upload the folder to a web host" static host is not
enough, because pages are rendered on the server and the enquiry form posts to
server code.

---

## First: two decisions

### 1. Is the code in GitHub?

I can confirm every change is committed on the `main` branch with nothing left
uncommitted. I cannot see whether this project is connected to GitHub — that
status lives in **Project settings → Git** in the Lovable editor. Open it and
check the repository name and the "in sync" message. If no repository is listed,
Git sync was never connected: connect it there (it always creates a new private
repository), or download the code from **Project settings → Git → Download
codebase** on a paid plan.

### 2. Where does the database live?

This is the part that decides whether self-hosting works at all.

The enquiry form, the lens-price enquiry and the forum all save through a
privileged database connection. That connection needs a secret key
(`SUPABASE_SERVICE_ROLE_KEY`) that **is not available on Lovable Cloud** — nobody
can read it there. On your own server, that key has to come from a database
project you control.

| Path | What works | What it costs you |
| --- | --- | --- |
| **A. Keep the site on Lovable's hosting** (Publish) | Everything, including enquiry forms and the forum | Nothing to set up. Stays on a `lovable.app` URL until you connect your own domain |
| **B. Self-host + your own database copy** | Everything, fully under your control | You create a database project, move the data and user accounts, and supply the keys |
| **C. Self-host but point at the current database** | Pages browse fine. **Enquiry forms and forum posting fail** | Not usable for lead capture — the whole point of the site |

Do not choose C. If you want the site on your server, plan for B.

---

## Option A — publish on Lovable (fastest)

Your public site is currently **3 commits behind** the code in the editor: the
newest banner change and the README are not live yet. Publish from the editor
(Publish → Publish changes) or ask me to publish.

Database changes and the published site behave differently: database migrations
apply immediately, but app code only goes live when you publish.

---

## Option B — self-host

### What you need on the server

- Node.js 22 or newer
- A reverse proxy (nginx or Caddy) for HTTPS
- A domain pointing at the server

### 1. Get the code

```bash
git clone <your-repository-url> cataractrx
cd cataractrx
npm install
```

### 2. Environment variables

**Baked in at build time** (read by the browser, so they must be set *before*
`npm run build`):

| Name | Purpose |
| --- | --- |
| `VITE_SUPABASE_URL` | Address of your database project |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Public key the browser uses |

**Read at run time** (set where the server process runs, never in the browser):

| Name | Purpose | Required |
| --- | --- | --- |
| `SUPABASE_URL` | Same database address, server side | Yes |
| `SUPABASE_PUBLISHABLE_KEY` | Public key, server side | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Privileged key used by the enquiry form, the lens-price enquiry and the forum | Yes — from a database project you control |
| `LOVABLE_API_KEY` | Powers the AI lens-guide feature | Only if you keep that feature |

`DATABASE_URL` and `STRIPE_SECRET_KEY` appear in the code as comments only —
nothing reads them today, so you do not need them.

### 3. Build for a Node server

The default build targets Cloudflare. For your own server, set the Node preset:

```bash
NITRO_PRESET=node-server npm run build
```

### 4. Run it

```bash
PORT=3000 HOST=127.0.0.1 node .output/server/index.mjs
```

### 5. Keep it running after a reboot (systemd)

`/etc/systemd/system/cataractrx.service`:

```ini
[Unit]
Description=CataractRx site
After=network.target

[Service]
Type=simple
WorkingDirectory=/var/www/cataractrx
ExecStart=/usr/bin/node .output/server/index.mjs
Environment=PORT=3000
Environment=HOST=127.0.0.1
Environment=SUPABASE_URL=...
Environment=SUPABASE_PUBLISHABLE_KEY=...
Environment=SUPABASE_SERVICE_ROLE_KEY=...
Environment=LOVABLE_API_KEY=...
Restart=always
User=www-data

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now cataractrx
```

### 6. Put HTTPS in front (nginx)

```nginx
server {
  listen 443 ssl http2;
  server_name www.cataractrx.com cataractrx.com;

  ssl_certificate     /etc/letsencrypt/live/cataractrx.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/cataractrx.com/privkey.pem;

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  }
}
```

TanStack routes work without any extra redirect file, so no SPA fallback rule is
needed.

### 7. Move the database and user accounts

1. Create your own database project (Supabase managed, or self-hosted Supabase).
   A plain PostgreSQL database is not enough — it has no auth, storage or the
   services this app calls.
2. Apply this project's migrations in order. They live in
   `supabase/migrations/`, applied by timestamp filename.
3. Export the data from the editor: **More → Database → Manage → Settings →
   Export data**. That export contains the records and the user accounts with
   their password hashes. Restore it into your new project with the standard
   PostgreSQL restore process — it is an archive, not a SQL file to paste.
4. Reconfigure sign-in providers and the allowed redirect URLs at the new
   project. Restored users keep their passwords, but anyone with an open session
   signs in again.
5. Storage files (uploaded images and attachments) are **not** in that export —
   download them and upload them into the matching buckets.
6. Set the environment variables above, then redeploy.

Keep the original database running until you have verified the new one.

---

## Check before you switch traffic

- [ ] Home page banner photo loads and the enquiry form is visible beside it
- [ ] A screening enquiry submitted from the home page appears in the enquiries list
- [ ] A lens-price enquiry saves
- [ ] A forum post can be created and stays hidden until it is verified and approved
- [ ] Sign in and sign out work
- [ ] Every main guide page opens, and the city pages open
- [ ] No console errors, no failed network requests
- [ ] `www.cataractrx.com` is set as the site's own address in the app's settings and in the database's allowed redirect list

---

## Notes

- The site's canonical address is `https://www.cataractrx.com`; keep that in the
  app's settings and in the sitemap so search results point to one place.
- Removing the original database deletes its export, backups, user accounts and
  storage files. Download and verify everything before removing it.
- Lovable's editor and AI agent cannot be self-hosted — only the app you built.
