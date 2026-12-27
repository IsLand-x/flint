import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE_URL = (process.env.SITE_URL || 'https://island-x.github.io/flint').replace(/\/+$/, '');
const parsedSite = new URL(SITE_URL);
const basePath = parsedSite.pathname === '/' ? '/' : parsedSite.pathname.replace(/\/+$/, '');

export default defineConfig({
  site: parsedSite.origin,
  base: basePath,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de', 'fr', 'es', 'it', 'nl', 'pl', 'zh-cn'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          de: 'de',
          fr: 'fr',
          es: 'es',
          it: 'it',
          nl: 'nl',
          pl: 'pl',
          'zh-cn': 'zh-CN',
        },
      },
    }),
  ],
});
