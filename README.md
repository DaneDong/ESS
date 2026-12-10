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

- `astro.config.mjs` — Astro config. The `site` option is required by the
  sitemap integration; replace `https://example.com` with the real production
  domain before deploying.
- `src/styles/global.css` — global stylesheet. Tailwind is imported here.
