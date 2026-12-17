import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import headingDots from './integrations/heading-dots.mjs';
import { CHECKED_ISO } from './src/data/rates.js';

export default defineConfig({
  site: 'https://www.staffcalculator.co.uk',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [preact(), headingDots(), sitemap({ filter: (page) => !page.includes('/404') && !page.includes('/embed/'), lastmod: new Date(CHECKED_ISO + 'T12:00:00Z') })],
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
