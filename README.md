# Familienband – Familiencoaching

A bright, warm animated marketing page for the family coaching practice of
Fatima: hero with a family photo and rating card, a services grid with photos,
how it works, an "about me" block with a portrait of Fatima, a tabbed look
inside with photos, numbers, testimonials, pricing (all calls
by video or phone), FAQ, contact form and footer. Bright mode is the
default; the sun/moon button in the header switches to dark mode and the
choice is remembered. German is the default language, English is one click
away. Every section is its own component and all copy lives in one file.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173 (Vite + the Worker in workerd)
bun run build      # dist/client (assets) + dist/familien_coaching/index.js (Worker)
```

## Edit it

- `src/content.ts` holds every string in German (default) and English, plus
  prices and links. Start there. `src/i18n.tsx` keeps the active language and
  the flag switch in `src/sections/Nav.tsx` flips it. `src/theme.tsx` keeps the
  active colour mode (bright by default, stored under `familienband:theme`) and
  `src/components/ThemeToggle.tsx` flips it.
- `src/sections/*` are the page sections. `src/App.tsx` stacks them; delete or
  reorder lines there to remove or move a section.
- `src/assets/photos/*` holds the photos for the hero, the services cards, the
  "about me" portrait of Fatima and the "look inside" tabs. The components
  import them, so Vite adds the right path and hash for every base path;
  replace a file to swap a photo. Alt text and photo labels live in
  `src/content.ts`.
- `src/styles.css` holds the design tokens (colours, radii, fonts, keyframes).
  Colour tokens are defined twice: light values in `@theme` (the default) and
  dark overrides under `html[data-theme='dark']`; use the tokens (`bg`,
  `surface`, `fg`, `accent`, `--edge-*`, `--cta-*`) in components instead of
  fixed colours so both themes keep working. Everything rounded is a squircle
  via `corner-shape`; true circles use `.round`. Bordered surfaces use the
  `depth` utility instead of a border: an inset edge plus a top highlight, the
  same treatment as the Freebuff desktop app. The element must be positioned;
  recolour the edge with `--depth-edge`.
- `src/worker/index.ts` is the Cloudflare Worker. `/api/subscribe` receives the
  email form; connect it to your provider or a D1 table.

## Deploy to GitHub Pages

Every push to `main` runs `.github/workflows/deploy.yml`. It builds the static
client with the repository name as base path and publishes `dist/client` to
GitHub Pages. The `/api/subscribe` route only exists in the Cloudflare Worker
build, so on Pages the demo form completes without sending the address.

## Deploy with Freebuff Sites

`deploy.json` already points at the build output. After `bun run build`, deploy
it with the `sites_deploy` tool (or the Sites API) from this directory.
