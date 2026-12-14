import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Custom domain anuragtyagi.tech is live (DNS -> GitHub Pages), so the site
// builds for the domain root. The old SITE_URL/BASE_PATH workflow env that
// kept github.io/portfolio/ working is intentionally no longer honoured.
export default defineConfig({
  site: 'https://anuragtyagi.tech',
  base: '/',
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
