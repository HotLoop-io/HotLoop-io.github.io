// The fourteen languages hotloop.io serves: English plus the thirteen the HotLoop products ship in
// (the term base is CODEX work/notes/i18n/glossary in the codex, the product catalogs are
// hotloop-flow web/src/i18n/ui.<code>.json). `path` is the URL folder, `tag` is the BCP 47 tag
// that goes in <html lang> and hreflang, `og` is the Open Graph locale. English has no folder, so
// every existing English URL stays exactly where it was.
import protocols from '../data/protocols.json';

export type Locale = {
  code: string;
  path: string;
  tag: string;
  og: string;
  name: string; // the language's own name, shown in the switcher
  dir: 'ltr' | 'rtl';
};

export const LOCALES: Locale[] = [
  { code: 'en', path: '', tag: 'en', og: 'en_US', name: 'English', dir: 'ltr' },
  { code: 'es', path: 'es', tag: 'es', og: 'es_ES', name: 'Español', dir: 'ltr' },
  { code: 'fr', path: 'fr', tag: 'fr', og: 'fr_FR', name: 'Français', dir: 'ltr' },
  { code: 'it', path: 'it', tag: 'it', og: 'it_IT', name: 'Italiano', dir: 'ltr' },
  { code: 'de', path: 'de', tag: 'de', og: 'de_DE', name: 'Deutsch', dir: 'ltr' },
  { code: 'nb', path: 'nb', tag: 'nb', og: 'nb_NO', name: 'Norsk bokmål', dir: 'ltr' },
  { code: 'bg', path: 'bg', tag: 'bg', og: 'bg_BG', name: 'Български', dir: 'ltr' },
  { code: 'el', path: 'el', tag: 'el', og: 'el_GR', name: 'Ελληνικά', dir: 'ltr' },
  { code: 'ko', path: 'ko', tag: 'ko', og: 'ko_KR', name: '한국어', dir: 'ltr' },
  { code: 'ja', path: 'ja', tag: 'ja', og: 'ja_JP', name: '日本語', dir: 'ltr' },
  { code: 'vi', path: 'vi', tag: 'vi', og: 'vi_VN', name: 'Tiếng Việt', dir: 'ltr' },
  { code: 'hi', path: 'hi', tag: 'hi', og: 'hi_IN', name: 'हिन्दी', dir: 'ltr' },
  { code: 'zh-Hans', path: 'zh-hans', tag: 'zh-Hans', og: 'zh_CN', name: '简体中文', dir: 'ltr' },
  { code: 'ar', path: 'ar', tag: 'ar', og: 'ar_AR', name: 'العربية', dir: 'rtl' },
];

export const DEFAULT = LOCALES[0];
export const OTHERS = LOCALES.slice(1);
export const byCode = (code: string) => LOCALES.find((l) => l.code === code) ?? DEFAULT;

// Pages that exist in every language. A page not listed here is English only, and a link to it
// from a translated page goes to the English page, so no link in any language is ever broken.
// These are route paths without the language folder.
export const TRANSLATED = ['/', '/free-demo/', '/products/', '/features/', '/glass/', '/node-red-alternative/', '/scada-alternative/', '/labview-alternative/', '/modbus-to-mqtt/', '/mqtt-broker/', '/opc-ua-gateway/', '/modbus-tcp-port/', '/unified-namespace/', '/codesys-webvisu-alternative/', '/iot/', '/edge/', '/relay/', '/gateway/', '/transmitter/', '/cascade/', '/unifi/', '/codesys/', '/flow/', '/integrations/', '/releases/', '/releases/core/', '/releases/flow/', '/releases/cascade/', '/releases/codesys/', '/releases/transmitter/', '/releases/rss.xml', ...protocols.map((p: { id: string }) => `/integrations/${p.id}/`)];

/** Which language a pathname is in, and the same path with the language folder taken off. */
export function split(pathname: string): { locale: Locale; rest: string } {
  const m = /^\/([^/]+)(\/.*)?$/.exec(pathname);
  const hit = m && OTHERS.find((l) => l.path === m[1]);
  return hit ? { locale: hit, rest: m![2] ?? '/' } : { locale: DEFAULT, rest: pathname };
}

/** The URL of a route in a language: only a translated page gets the language folder. */
export function href(route: string, locale: Locale): string {
  if (locale === DEFAULT) return route;
  const [p, frag] = route.split('#');
  if (!TRANSLATED.includes(p)) return route;
  const out = p === '/' ? `/${locale.path}/` : `/${locale.path}${p}`;
  return frag ? `${out}#${frag}` : out;
}
