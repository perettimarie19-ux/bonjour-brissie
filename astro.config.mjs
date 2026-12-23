// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://perettimarie19-ux.github.io',
  base: '/bonjour-brissie',
  trailingSlash: 'always',
  integrations: [sitemap(), mdx()],
});
