import { defineConfig } from 'astro/config';

// Add `site: 'https://your-domain'` here once the site has an address.
export default defineConfig({
  // The CSS minifier folds animation-timeline into the animation shorthand, which browsers reject.
  // That would switch off every scroll animation, so CSS is left unminified.
  vite: { build: { cssMinify: false } },
});
