# Anurag Tyagi / Portfolio v3

Static Astro + Tailwind site. GitHub Pages: https://anuragtyagi-si.github.io/portfolio/

## Develop

Node 24; `npm ci`, then `npm run dev`. Open `/portfolio/` on the displayed port.
`npm run build` runs Astro's strict checks and builds static output. `npm run preview` serves the build.
No pre-commit hooks are configured.

## Editing contract

- `src/styles/tokens.css`: all brand, theme, spacing and type tokens.
- `src/content/site.ts`: identity, honest project copy, rates, research and social URLs.
- `src/pages/`: homepage and three static case studies.
- `public/images/`: approved imagery slots. Set a project's `image` to `/images/file.webp` to replace its brand artwork. No generated imagery is currently used.
- `public/resume/anurag-tyagi-resume-2026.pdf`: reserved for the supplied PDF. The download link appears only when the file exists at build time.
- `public/brand/`: supplied Apex AT assets, XML ampersands corrected. Header geometry matches the supplied SVG master. OG PNG derives from the supplied dark horizontal PNG.

## Deploy

PRs build but do not deploy. Merges/pushes to `main` build and deploy via GitHub Actions. Pages source must be **GitHub Actions**. No custom domain/CNAME is configured. All internal URLs respect `/portfolio/`.

The generated sitemap is linked in each page's head and footer. Project Pages serves `robots.txt` under `/portfolio/`, not at the host root; this repository cannot set host-root crawler policy. Submit `https://anuragtyagi-si.github.io/portfolio/sitemap-index.xml` directly in Search Console when configuring search indexing.

GitHub Pages **does not apply `_headers`**. The build adds a hash-based Content Security Policy meta tag to each HTML page (no unsafe-inline) and writes a portable header policy for compatible hosts. Frame protection, Permissions-Policy and other response-only headers require a compatible host/proxy; HTTPS is enforced by Pages. No analytics, forms, credentials, external scripts or runtime API calls are included. Contact opens the visitor's email client.

## Content sources

The owner's 6 December 2026 brief governs project status, education, stack, research and contact details. Services mirror the supplied Starter Rate Card (INR direct vs USD); the internal floor and conditional first-client discount are not public offers. The Udasina site is **in progress / launching soon**, not launched. The paper's 90% result is research-specific, not a clinical claim. Social URLs supplied directly by Anurag; Upwork/X intentionally absent.
