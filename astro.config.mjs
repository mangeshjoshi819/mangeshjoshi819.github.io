// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Your public URL. Used for RSS, sitemap and canonical links.
  // If you buy a custom domain later, change this (and add public/CNAME).
  site: 'https://mangeshjoshi819.github.io',
  // No `base` is needed because the repo is named <username>.github.io.
  // For a project repo (e.g. github.com/you/blog) you'd add: base: '/blog'

  integrations: [sitemap()],

  markdown: {
    // Code-block colours. Any Shiki theme works: https://shiki.style/themes
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
