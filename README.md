# Energy Storage Science — Website

An Astro + Tailwind CSS static website.

## Tech stack

- [Astro](https://astro.build/) (static output)
- [Tailwind CSS](https://tailwindcss.com/) via `@tailwindcss/vite`
- [@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/)

## Requirements

- Node.js >= 22.23.4
- npm

## Getting started

```bash
# Install dependencies
npm install

# Start the dev server (http://localhost:4321)
npm run dev

# Build the static site into dist/
npm run build

# Preview the production build locally
npm run preview

# Type-check and lint the project
npm run lint
```

## Configuration

- `astro.config.mjs` — Astro config. `site` is `https://energystoragescience.com/`
  and is used for the sitemap, canonical and Open Graph URLs.
- `src/styles/global.css` — global stylesheet. Tailwind is imported here.
- `src/content/` — site copy (homepage content, product data). Pages only render these.
- `functions/api/contact.js` — Cloudflare Pages Function that sends inquiry emails
  via Resend and optionally verifies Cloudflare Turnstile.

## Deployment (Cloudflare Pages)

The site deploys automatically on push to `main` via the Cloudflare Pages Git
integration.

### Build settings (Pages → project → Settings → Builds & deployments)

- Build command: `npm run build`
- Build output directory: `dist`
- Set `NODE_VERSION = 22` (Pages defaults to Node 18; Astro requires >= 22.23)

`functions/` is auto-detected by Pages — no extra config is needed for the
contact endpoint at `/api/contact`.

### Environment variables (Pages → project → Settings → Environment variables)

Copy `.env.example` and fill in the real values in the dashboard. Required:
`RESEND_API_KEY`. Optional: `CONTACT_TO`, `CONTACT_FROM`, `TURNSTILE_SECRET_KEY`,
`PUBLIC_TURNSTILE_SITE_KEY`. Secrets are only ever read from `env`; no real
values are committed.

Set them either in the dashboard (Settings → Environment variables → Add) or,
non-interactively, with the Wrangler CLI (recommended for automation):

```bash
# one JSON file of { "KEY": "value" }, then:
npx wrangler pages secret bulk secrets.json --project-name ess
npx wrangler pages secret list --project-name ess
```

> Note: setting `deployment_configs.*.env_vars` via the Pages REST API is **not
> reliable** for git-connected projects — a deployment can reset those values.
> The dashboard or `wrangler pages secret` is the supported path.

### Resend: verify the sending domain

1. In Resend → Domains, add `energystoragescience.com`.
2. Add the DNS records Resend shows (DKIM) to the domain's DNS, then verify.
3. Create an API key (Resend → API Keys) and set it as `RESEND_API_KEY`.
4. The default sender is `Energy Storage Science <noreply@energystoragescience.com>`;
   override with `CONTACT_FROM` if you prefer another sender on the verified domain.

### Turnstile (optional anti-spam)

Create a Turnstile site in the Cloudflare dashboard, then set both
`TURNSTILE_SECRET_KEY` (server) and `PUBLIC_TURNSTILE_SITE_KEY` (frontend).
If unset, the widget is hidden and the captcha is not enforced.

### Local testing of the contact function

```bash
npx wrangler pages dev dist
```

Serve the endpoint with real env vars via `wrangler pages dev --binding ...` or a
`.dev.vars` file (git-ignored). `wrangler.toml` at the repo root configures
`pages_build_output_dir` for this workflow; it is not used by the Pages Git
integration.
