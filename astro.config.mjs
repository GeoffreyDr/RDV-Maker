import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import { site } from './src/config/site.ts';

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [mdx(), sitemap({ filter: (page) => !/\/(404|apercu-visuels|bienvenue|cgv|confidentialite|cookies|mentions-legales)\/?$/.test(new URL(page).pathname.replace(/\/$/, '')) , lastmod: new Date() })],
  vite: { plugins: [tailwindcss()] },
});
