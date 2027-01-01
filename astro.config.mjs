import { defineConfig } from 'astro/config';
// @ts-check
import tailwindcss from '@tailwindcss/vite';

import mdx from '@astrojs/mdx';

import sitemap from '@astrojs/sitemap';

import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import untranslatedRedirects from './src/integrations/untranslated-redirects.mjs';

import { defaultLang, locales, getRedirectFallbacks } from './src/i18n/locales';

const isDev = process.env.NODE_ENV !== 'production';
const defaultLocale = defaultLang;
const redirectFallbacks = getRedirectFallbacks();

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },

  site: 'https://reinamultiservicios.es',

  i18n: {
    defaultLocale,
    locales,
    routing: {
      prefixDefaultLocale: false,
    },
  },

  integrations: [
    mdx(),
    markdoc(),
    sitemap({
      entryLimit: 50000,
      filter: p => !p.includes('/legal/') && !p.includes('/gracias') && !/\/404\/?$/.test(p),
    }),
    react(),
    untranslatedRedirects({ defaultLocale, locales, fallback: redirectFallbacks }),
    ...(isDev ? [keystatic()] : []),
  ],
});