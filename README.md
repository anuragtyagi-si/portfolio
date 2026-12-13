# Anurag Tyagi / Portfolio v3

Static Astro + Tailwind site. Production domain: https://anuragtyagi.tech/ (prepared; live once DNS is set). Until then: https://anuragtyagi-si.github.io/portfolio/

## Develop

Node 24; `npm ci`, then `npm run dev`. Open the displayed port.
`npm run build` runs Astro's strict checks and builds static output. `npm run preview` serves the build.
No pre-commit hooks are configured.

## Editing contract

- `src/styles/tokens.css`: all brand, theme, spacing and type tokens.
- `src/content/site.ts`: identity, honest project copy, rates, research and social URLs.
- `src/pages/`: homepage and three static case studies.
- `public/images/`: real captures of the live infloop demo, the Udasina preview and this site (1600x1000 at 2x, 390x844 at 3x), never generated art. `Screen.astro` frames them in CSS and serves AVIF/WebP ladders (640-2560px desktop, 320-780px phone); `scripts/make-screens.mjs <name>` rebuilds a ladder from `artifacts/cap-<name>-<kind>.png`. Every slot stays at or above 1.0 density on 2x screens.
- `public/anurag-tyagi-resume-2026.pdf`: supplied PDF, unchanged, downloadable in the hero, contact and footer. Its pre-existing domain text is not a configured deployment domain.
- `public/brand/`: supplied Apex AT assets, XML ampersands corrected. Header geometry matches the supplied SVG master. OG PNG derives from the supplied dark horizontal PNG.

## Deploy

PRs build but do not deploy. Merges/pushes to `main` build and deploy via GitHub Actions. Pages source must be **GitHub Actions**. The site is configured for `https://anuragtyagi.tech` at base `/` (`astro.config.mjs`, `public/CNAME`). Until DNS is live the workflow's build step overrides `SITE_URL`/`BASE_PATH` so the github.io/portfolio/ URL keeps working. Go-live: add the DNS records, delete that `env` block from the workflow, then set the custom domain in Pages settings. All internal URLs follow the configured base.

The generated sitemap is linked in each page's head and footer, and `robots.txt` is generated from the same site config. Submit `https://anuragtyagi.tech/sitemap-index.xml` in Search Console once the domain is live.

GitHub Pages **does not apply `_headers`**. The build adds a hash-based Content Security Policy meta tag to each HTML page (no unsafe-inline) and writes a portable header policy for compatible hosts. Frame protection, Permissions-Policy and other response-only headers require a compatible host/proxy; HTTPS is enforced by Pages. No analytics, forms, credentials, external scripts or runtime API calls are included. Contact opens the visitor's email client.

Accepted risks: `npm audit` reports moderate advisories in `css-what` via `svgo`, a build-time dependency of Astro; none of that code ships to visitors, and the only fix offered is a breaking Astro downgrade. Workflow actions are pinned to commit SHAs; update the SHA and the version comment together.

## Content sources

The owner's 6 December 2026 brief governs project status, education, stack, research and contact details. Services mirror the supplied Starter Rate Card (INR direct vs USD); the internal floor and conditional first-client discount are not public offers. The Udasina site is **in progress / launching soon**, not launched. The paper's 90% result is research-specific, not a clinical claim. Social URLs supplied directly by Anurag; Upwork/X intentionally absent.

The supplied ChatGPT pack informs the hero, About, case studies, services introduction, process, research and microcopy. Alternate headlines stay in `site.ts`. Pack prices are not substituted for the rate card; this portfolio correctly lists Astro, not the pack's React stack. Unsupported client/marketplace counts, unpaid-call offers, commercial outcomes and numerical marketing strips are omitted. The supplied PDF takes precedence over the ATS draft for numerical conflicts. Further Grok/Gemini packs can refine the existing token/content contracts.

## Dark-first by design

Dark is the default theme as a brand choice, not a system-preference fallback: the Apex AT identity is built on emerald and gold over a near-black ground, so first-time visitors always see that version. The light theme is a fully supported alternative, chosen with the header toggle and remembered in `localStorage`. Artwork panels (hero arch, Apex cover, capture grounds, contact panel) stay dark in both themes through scoped tokens in `src/styles/tokens.css`.

## Pages and navigation

Home, Work (`/work/` plus one case study per project), Services (`/services/`, full rate card), About (`/about/`) and Contact (`/contact/`). Shared sections are components in `src/components/`; page titles, descriptions and copy live in `src/content/site.ts`.

The header is sticky with a blurred backdrop. Navigation links go to pages; on Home, the link for the section in view is also marked while scrolling.

## Motion and cursor

`src/styles/atelier.css` and `src/scripts/atelier.ts` add the pointer-driven tilt/parallax and the emerald-and-gold cursor theme. Both apply only to fine pointers (no touch), the motion is off under `prefers-reduced-motion`, and the native cursor is restyled, never hidden. Signal Lime is reserved for the availability dot and focus rings.
