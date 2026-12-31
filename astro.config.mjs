import { defineConfig } from 'astro/config';

// Vercel gives the site's address when it builds there. Anywhere else, the local address is used.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  // Link previews depend on this address.
  site: vercel ? `https://${vercel}` : 'http://localhost:4321',
  // The CSS minifier folds animation-timeline into the animation shorthand, which browsers reject.
  // That would switch off every scroll animation, so CSS is left unminified.
  vite: { build: { cssMinify: false } },
});
