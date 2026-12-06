import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL / BASE_PATH exist only so the Pages workflow can keep serving github.io/portfolio/ until DNS for the custom domain is live.
export default defineConfig({
  site: process.env.SITE_URL || 'https://anuragtyagi.tech',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
