# GlimmerInk Creations

Marketing site for **GlimmerInk Creations** — a web studio in Busia, Kenya that builds business
websites, online shops, management systems and UI demos for clients across the country.

**Live:** [glimmerink.co.ke](https://glimmerink.co.ke)

Every route is prerendered to static HTML at build time, so the site reads, ranks and links
correctly without JavaScript. React only adds the interactive layer on top of the markup.

---

## Stack

| Concern   | Choice                                                          |
| --------- | --------------------------------------------------------------- |
| UI        | React 18, React Router 6                                        |
| Build     | Vite 7 — client build, SSR build, then a prerender pass         |
| Styling   | Tailwind CSS 3 (+ `forms`, `typography`, `aspect-ratio` plugins) |
| Animation | Framer Motion and CSS keyframes, both respecting reduced motion |
| Icons     | `lucide-react`                                                   |
| Forms     | EmailJS browser SDK                                             |
| Hosting   | Netlify (`netlify.toml` headers, `public/_redirects`)            |
| Analytics | Google Analytics 4, deferred until first interaction            |

## Getting started

```bash
npm install
cp .env.example .env     # then fill in the EmailJS ids
npm run dev              # http://localhost:5173
```

`.env` is git-ignored. All three `VITE_EMAILJS_*` values are public by design (the EmailJS SDK
sends them from the browser); an empty config only means the contact form cannot send, which is
why CI and local builds do not need real credentials.

## Scripts

| Script                   | What it does                                                         |
| ------------------------ | -------------------------------------------------------------------- |
| `npm run dev`            | Vite dev server with HMR                                             |
| `npm run build`          | Client build → SSR build → prerender all routes → `dist/`            |
| `npm run preview`        | Serve the built `dist/` locally                                      |
| `npm run lint`           | ESLint 9 flat config over `src/`, `scripts/` and config files        |
| `npm run image-variants` | Build responsive twins for new screenshots, refresh `imageMeta.js`   |
| `npm run convert-images` | Convert source images to WebP                                        |
| `npm run resize-images`  | Resize oversized source images                                       |
| `npm run make-favicons`  | Regenerate the favicon / app-icon set                                |

Two asset generators are run by hand rather than through npm, because they are only needed when
copy or the mark changes: `node scripts/generate-og.js` (1200×630 social cards; needs
`puppeteer-core` plus an installed Chrome/Edge) and `node scripts/generate-favicon.js`.

## Project layout

```text
src/
  pages/            one file per route (prerendered at build time)
  components/
    Home/ Work/ Services/ About/ Contact/   page-specific sections
    Header/         sticky header, desktop nav, mobile menu, action bar
    Footer/ Season/ SEO/ ui/                shared pieces and primitives
  data/             projects, services, posts, pricing, seasons, imageMeta
  utils/            analytics, route preloaders, helpers
scripts/
  prerender.js      renders every route with the SSR bundle, rewrites head tags, writes sitemap
  make-image-variants.js, convert-to-webp.js, resize-images.js, generate-og.js
public/             fonts, images, favicons, service worker, robots.txt, _redirects
```

## How the build works

1. `vite build` bundles the client into `dist/` with hashed assets.
2. `vite build --ssr src/entry-server.jsx` produces `dist-ssr/` for server-side rendering.
3. `scripts/prerender.js` renders each route with that bundle and writes
   `dist/<route>/index.html`, a `404.html` and `dist/sitemap.xml`. For every route it rewrites the
   title, description, canonical, Open Graph and Twitter tags, injects the route's JSON-LD graph,
   and drops the home-only hero preload so other pages do not fetch an unused image at high
   priority.
4. Netlify serves the static files; `public/sw.js` keeps visited pages available offline.

## Design-system rules

These keep the layout predictable as pages are added:

- **`container-page`** (`src/index.css`) is the only page container: 80rem wide, growing to 90rem
  at 1536px and 100rem at 1920px, with gutters stepping up from 1rem to 3.5rem. Do not hand-roll
  `max-w-*` + `mx-auto` + `px-*` wrappers, and never put `px-*` on the same element as
  `container-page` — the gutter doubles. Apply it at section level so full-bleed backgrounds still
  span the viewport. Reading columns use `container-page max-w-3xl|4xl|5xl`; the utility wins over
  the component layer, so the container only supplies the gutter.
- **Section rhythm** is `py-12 md:py-16 2xl:py-24` for content sections and
  `py-20 md:py-32 2xl:py-40` for the closing CTA. Vertical spacing grows with the container, so
  wide screens do not look cramped.
- **Hero headings** follow one scale: two-column heroes (`Home`, `About`, `Services`) use
  `text-[2rem] → sm:text-5xl → lg:text-[3.4rem]`, single-column heroes (`Contact`, `Demos`,
  `Work`) step to `lg:text-6xl`, and reading pages (`Blog`, `Privacy`, 404) stop at `text-5xl`.
- **Colour** always ships as a pair: a light utility with its `dark:` counterpart, or the
  `text-text-light` / `text-text-dark` tokens. The theme is applied by an inline script in
  `index.html` before first paint, so there is no flash and no hydration mismatch.
- **Anchors** that can be linked to need `scroll-mt-20 lg:scroll-mt-24` to clear the sticky header.

## Images

Add a screenshot, run `npm run image-variants`, and commit the generated twins plus
`src/data/imageMeta.js`. `SafeImage` uses that metadata for intrinsic `width`/`height` (zero layout
shift) and to pick the right variant, so no image should be dropped in without it.

## SEO, performance and accessibility

- Per-route metadata, JSON-LD, `sitemap.xml`, `robots.txt` and social cards are generated or
  rewritten during the build.
- Fonts are self-hosted and preloaded; the hero image is preloaded only on the home page.
- Below-the-fold sections use `content-visibility: auto` to bring first paint forward.
- The header, mobile menu and forms carry explicit ARIA labels, focus management and visible focus
  rings; a skip link precedes the header; all motion is disabled under
  `prefers-reduced-motion: reduce`; and a `<noscript>` banner explains what needs JavaScript.
- Google Analytics loads on first interaction (or 8s after load) instead of blocking the main
  thread.

## Deployment

Pushes to `main` deploy through Netlify (`npm run build`, publish `dist`).
`.github/workflows/ci.yml` runs lint plus a full prerender build on every push and pull request, so
a broken page fails there first.

`netlify.toml` sets the CSP and the long-lived cache headers. **If you add a third-party script,
font, image host or API, add its origin to the matching `Content-Security-Policy` directive in
`netlify.toml`** — otherwise the browser blocks it in production without an obvious error.

## Conventions

- ESLint (flat config) must pass; there is no formatter step, so match the surrounding style.
- `.editorconfig` and `.gitattributes` keep whitespace and line endings consistent: 2-space
  indent, UTF-8, CRLF in the working tree, LF in the repository.
- Node `^20.19.0 || >=22.12.0` (Vite 7 requirement) — also pinned in `package.json#engines`.

