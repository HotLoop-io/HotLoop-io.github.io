// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { copyFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { NOT_IN_SITEMAP, SITEMAP_LANGUAGES, LANGUAGE_FOLDER } from './scripts/sitemap-exclude.mjs';

// English plus the thirteen languages the HotLoop products ship in. English has no folder, so every
// English URL is exactly where it always was. The same list lives in src/i18n/locales.ts, which the
// pages read; scripts/i18n-check.mjs fails the build if the two ever disagree.
// https://docs.astro.build/en/guides/internationalization/
const LANGS = {
  en: 'en', es: 'es', fr: 'fr', it: 'it', de: 'de', nb: 'nb', bg: 'bg', el: 'el',
  ko: 'ko', ja: 'ja', vi: 'vi', hi: 'hi', 'zh-hans': 'zh-Hans', ar: 'ar',
};

// Relay used to be served at /edge-relay/. Every language keeps that address as a redirect.
const RELAY_REDIRECTS = Object.fromEntries(
  Object.keys(LANGS).map((folder) => [
    folder === 'en' ? '/edge-relay/' : `/${folder}/edge-relay/`,
    folder === 'en' ? '/relay/' : `/${folder}/relay/`,
  ]),
);

export default defineConfig({
  site: 'https://hotloop.io',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: true,
  // The release notes for IoT, Edge, Gateway and Relay are one line, HotLoop
  // core, so the old Gateway URL goes there and no link breaks. The old Relay
  // address redirects too, in every language.
  redirects: { '/releases/gateway/': '/releases/core/', ...RELAY_REDIRECTS },
  // Prefetch on viewport entry. With view transitions this is what makes a
  // click feel instant instead of merely fast.
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  // The 404 page must not be in the sitemap: it is marked noindex, and listing a
  // noindex page there is a contradiction Search Console reports as an error.
  i18n: {
    defaultLocale: 'en',
    locales: [
      'en',
      ...Object.keys(LANGS).filter((k) => k !== 'en' && k !== 'zh-hans'),
      { path: 'zh-hans', codes: ['zh-Hans', 'zh'] },
    ],
    routing: { prefixDefaultLocale: false },
  },
  // English first: the sitemap lists the English pages only until SITEMAP_LANGUAGES is switched on (scripts/sitemap-exclude.mjs),
  // then it carries the same hreflang alternates the pages do, for the pages that exist in every language.
  integrations: [
    sitemap({
      filter: (page) => !NOT_IN_SITEMAP.test(page) && (SITEMAP_LANGUAGES || !LANGUAGE_FOLDER.test(page)),
      ...(SITEMAP_LANGUAGES ? { i18n: { defaultLocale: 'en', locales: LANGS } } : {}),
    }),
    // Crawlers and monitors ask for /sitemap.xml by habit. The plugin writes sitemap-0.xml (one file at this
    // size) and an index; this copies the index to /sitemap.xml so every address answers and no page is listed in two sitemap files.
    {
      name: 'sitemap-xml-alias',
      hooks: {
        'astro:build:done': ({ dir }) => {
          const from = fileURLToPath(new URL('sitemap-index.xml', dir));
          if (existsSync(from)) copyFileSync(from, fileURLToPath(new URL('sitemap.xml', dir)));
        },
      },
    },
  ],
});
