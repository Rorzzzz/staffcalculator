import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.staffcalculator.co.uk',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [preact(), sitemap({ filter: (page) => !page.includes('/404') && !page.includes('/embed/') })],
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
