import { defineConfig } from 'astro/config';

export default defineConfig({
  // Change this if the site moves to another address. Link previews depend on it.
  site: 'https://ananya18.netlify.app',
  // The CSS minifier folds animation-timeline into the animation shorthand, which browsers reject.
  // That would switch off every scroll animation, so CSS is left unminified.
  vite: { build: { cssMinify: false } },
});
