// Sisinoir Dev · sitio estático (HTML puro en el CDN: lo más rápido para Lighthouse y para los rastreadores).
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/data/env.mjs';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [
    react(),
    sitemap({ filter: (p) => !p.includes('/404') && !p.includes('/privacidad') && !p.endsWith('.md'), changefreq: 'weekly' }),
  ],
  image: { responsiveStyles: true },
});
