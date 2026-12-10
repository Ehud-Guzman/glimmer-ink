# GlimmerInk Creations

Marketing site for **GlimmerInk Creations** — a web studio in Busia, Kenya that builds business
websites, online shops, management systems and UI demos for clients across the country.

**Live:** [glimmerink.co.ke](https://glimmerink.co.ke)

Every route is prerendered to static HTML at build time, so the site reads, ranks and links
correctly without JavaScript. React only adds the interactive layer on top of the markup.

---

## Stack

| Concern   | Choice                                                           |
| --------- | ---------------------------------------------------------------- |
| UI        | React 18, React Router 6                                         |
| Build     | Vite 7 — client build, SSR build, then a prerender pass          |
| Styling   | Tailwind CSS 3 (+ `forms`, `typography`, `aspect-ratio` plugins) |
| Animation | Framer Motion and CSS keyframes, both respecting reduced motion  |
| Icons     | `lucide-react`                                                   |
| Forms     | EmailJS browser SDK                                              |
| Hosting   | Netlify (`netlify.toml` headers, `public/_redirects`)            |
| Analytics | Google Analytics 4, consent-gated and deferred                   |
| Quality   | ESLint 9 (flat config), Prettier, Lighthouse CI                  |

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

| Script                   | What it does                                                          |
| ------------------------ | --------------------------------------------------------------------- |
| `npm run dev`            | Vite dev server with HMR                                              |
| `npm run build`          | Client build → SSR build → prerender all routes → `dist/`             |
| `npm run preview`        | Serve the built `dist/` locally                                       |
| `npm run lint`           | ESLint 9 flat config over `src/`, `scripts/` and config files         |
| `npm run format`         | Prettier, writing changes                                             |
| `npm run format:check`   | Prettier in check mode (what CI runs)                                 |
| `npm run image-variants` | Build responsive twins for new screenshots, refresh `imageMeta.js`    |
| `npm run logo-light`     | Rebuild `logo-white.webp` (dark-theme wordmark) from `logo-blue.webp` |
| `npm run convert-images` | Convert source images to WebP                                         |
| `npm run resize-images`  | Resize oversized source images                                        |
| `npm run make-favicons`  | Regenerate the favicon / app-icon set                                 |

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
  utils/            analytics, consent, season, route preloaders, helpers
  index.css         Tailwind entry plus the container-page and button layers
  season.css        the seasonal theme (see below)
scripts/
  prerender.js      renders every route with the SSR bundle, rewrites head tags, writes sitemap
  make-image-variants.js, convert-to-webp.js, resize-images.js, generate-og.js,
  make-logo-light.js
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
- **Buttons** are `btn-primary` and `btn-outline` (`src/index.css`). They carry the shared type,
  radius, padding and focus ring, so an action looks the same on every page. Pass size or shape
  utilities only where a spot really differs (`btn-primary rounded-full px-4 py-2 text-sm`); the
  utilities layer is emitted after the component layer, so the override always wins.
- **Section rhythm** is `py-12 md:py-16 2xl:py-24` for content sections and
  `py-20 md:py-32 2xl:py-40` for the closing CTA. Vertical spacing grows with the container, so
  wide screens do not look cramped.
- **Hero headings** follow one scale: two-column heroes (`Home`, `About`, `Services`) use
  `text-[2rem] → sm:text-5xl → lg:text-[3.4rem]`, single-column heroes (`Contact`, `Demos`,
  `Work`) step to `lg:text-6xl`, and reading pages (`Blog`, `Privacy`, 404) stop at `text-5xl`.
- **Colour** always ships as a pair: a light utility with its `dark:` counterpart, or the
  `text-text-light` / `text-text-dark` tokens. The theme is applied by an inline script in
  `index.html` before first paint — a saved choice if there is one, otherwise the operating
  system's `prefers-color-scheme` — so there is no flash and no hydration mismatch.
- **Anchors** that can be linked to need `scroll-mt-20 lg:scroll-mt-24` to clear the sticky header.

## Contact page

Two things on `/contact` are alive rather than static:

- **The clock.** `src/utils/studioTime.js` reads the real time in Busia (pinned to
  `Africa/Nairobi`, not the visitor's zone, so a client in Berlin sees when a call would actually
  be answered) and works out whether the desk is staffed. `StudioClock` renders it as the second
  hero pill and as the second line of the Working Hours card, with `StatusDot` carrying the
  green/amber state. The hook goes through `useSyncExternalStore`: the server snapshot is empty,
  so the prerendered HTML shows the static hours (`Mon–Fri, 8AM–5PM EAT`) and the live value
  swaps in after hydration — no mismatch, and crawlers still read the opening hours. The snapshot
  is a string cached per minute, so React re-renders when the minute rolls over and stays quiet
  in between. `OFFICE_HOURS` in that file is the only place the hours are written down.
- **The ringing phone tile.** `CallCard` shakes the handset once when the tile is hovered,
  focused or pressed (`.call-card` and `@keyframes phone-ring` in `src/index.css`). It is
  decoration around a plain `tel:` link: it works with JavaScript off and the reduced-motion rule
  flattens the animation, while the badge still says whether the number will be answered right
  now. No sound is ever played.
- **The entrances are CSS, not JavaScript.** The tiles use `.card-fade-in` and each quote change
  uses `.quote-in` (`src/index.css`), so they are painted from the prerendered HTML rather than
  waiting for hydration. A framer `initial={{ opacity: 0 }}` would ship `style="opacity:0"` in
  every prerendered page — acceptable for a decorative reveal, not for the one card carrying the
  `tel:` link. The page-wide `<noscript>` rule in `index.html` covers the JavaScript-off case for
  the other reveals on the site.

## Seasonal theme

`src/data/seasons.js` holds the dated seasons, the offer and the copy; the `season-boot` plugin in
`vite.config.js` inlines `resolveSeason()` into `index.html` so the right attributes are on `<html>`
before first paint. `src/season.css` and `src/components/Season/` do the rest.

- Preview any season at any time with `?season=christmas` (add `&phase=newyear` for a later phase)
  and switch it off with `?season=off`; the choice lasts for the browser session.
- Visitors can hide the decoration from the footer (`FestiveSwitch`), close the announcement bar, or
  turn just the snow off. Those choices are remembered in `localStorage`.
- Nothing outside a season is affected: the theme hangs off `html[data-season]`, and out of season
  `--season-bar-h` is `0px`, so the layout and the prerendered markup are exactly what they were.

Christmas keeps blue as the brand colour and treats red, green and gold as accents only:

- a crimson announcement bar (`#c1121f`) with a gold CTA, a gold underline and a slow gold sheen
  travelling along it;
- a garland of warm bulbs under the header — each one a metallic socket, a glass body drawn with a
  gradient and a specular highlight, and a soft bloom behind it — in two layers that twinkle at
  different speeds, plus a static pool of colour under the glass at night;
- swinging baubles beside the hero (gradient, rim light and a gold band), a Santa hat on the logo, a
  candy-cane rule on the footer and a soft red/green/gold glow along the top of the viewport;
- snowfall that stays out of the way: 30 flakes on desktop, 16 on phones, each one falling in a
  straight line while it sways, in three depth buckets (small and hazy far away, big and sharp up
  close), with a gradient edge that catches the light and a pale ring so white flakes stay visible on
  the light background;
- every animation is `transform` or `opacity` only, so the decoration never touches layout, and a
  flake's glow is a gradient rather than stacked box-shadows: one paint per flake instead of three;
- reduced motion drops the snow and the animation, and the footer switch turns the decoration off
  entirely.

Adding another season means adding an entry to `SEASONS`, `SEASON_FEATURES`, `SEASON_OFFERS` and
`SEASON_COPY`; the bar, the toggles and the offer plumbing pick it up without further changes.

## Images

Add a screenshot, run `npm run image-variants`, and commit the generated twins plus
`src/data/imageMeta.js`. `SafeImage` uses that metadata for intrinsic `width`/`height` (zero layout
shift) and to pick the right variant, so no image should be dropped in without it.

`public/` holds three logo files, named for their job: `logo-blue.webp` (light theme — flat RGB with a
near-white plate baked in, so it needs no card behind it), `logo-white.webp` (dark theme: the same
artwork as white ink on transparency) and `logo-mark.webp` (the small About avatar). `BrandLogo`
swaps the first two with `dark:hidden` / `dark:block`, so the header, mobile menu and footer show one
logo on either theme with nothing parked behind it. After replacing the wordmark, run
`npm run logo-light` to regenerate the white twin, then `npm run image-variants` so `imageMeta.js`
picks up the new file. `public/favicon_io/` is the generated app-icon set
referenced by `manifest.webmanifest`, `index.html` and the service worker — regenerate it with
`npm run make-favicons` rather than editing those files by name.

## SEO, performance and accessibility

- Per-route metadata, JSON-LD, `sitemap.xml`, `robots.txt` and social cards are generated or
  rewritten during the build.
- Fonts are self-hosted and preloaded; the hero image is preloaded only on the home page.
- Below-the-fold sections use `content-visibility: auto` to bring first paint forward.
- The header, mobile menu and forms carry explicit ARIA labels, focus management and visible focus
  rings; a skip link precedes the header; all motion is disabled under
  `prefers-reduced-motion: reduce`; and a `<noscript>` banner explains what needs JavaScript.
- Google Analytics is off until the visitor agrees in the consent banner (choice remembered, and
  changeable from the footer via **Analytics settings**). Even after consent it loads on first
  interaction rather than blocking the main thread.

## Deployment

Pushes to `main` deploy through Netlify (`npm run build`, publish `dist`).
`.github/workflows/ci.yml` runs lint, a Prettier check and a full prerender build on every push and
pull request, then a Lighthouse CI pass over the prerendered output: accessibility, SEO and best
practices are hard gates, while performance is a warning because shared runners are noisy.

`netlify.toml` sets the CSP and the long-lived cache headers. **If you add a third-party script,
font, image host or API, add its origin to the matching `Content-Security-Policy` directive in
`netlify.toml`** — otherwise the browser blocks it in production without an obvious error.

## Conventions

- `npm run lint` and `npm run format:check` must both pass; run `npm run format` before committing.
  Prettier settings live in `.prettierrc.json`, and `.prettierignore` keeps generated files
  (`imageMeta.js`, `sw.js`, `sitemap.xml`) out of the loop.
- `.editorconfig` and `.gitattributes` keep whitespace and line endings consistent: 2-space indent,
  UTF-8, CRLF in the working tree, LF in the repository. Prettier's `endOfLine: "auto"` means it
  never rewrites a file to the other style.
- Node `^20.19.0 || >=22.12.0` (Vite 7 requirement) — also pinned in `package.json#engines`.
