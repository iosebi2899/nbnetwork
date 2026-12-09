// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Public address of the site (canonical URLs, sitemap, structured data).
  // SITE_URL overrides it, e.g. for a preview deployment.
  site: process.env.SITE_URL ?? 'https://nb.net.ge',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  build: {
    // Single-page site: inline all CSS so there is no render-blocking stylesheet request.
    inlineStylesheets: 'always',
  },
  compressHTML: true,
  vite: {
    // Leaflet is imported lazily, so Vite would only discover it on first map load and
    // re-optimize mid-session (504 "Outdated Optimize Dep" → map fails in dev). Pre-bundle it.
    optimizeDeps: { include: ['leaflet'] },
  },
});
