// <head> tags that depend on language: canonical, hreflang, og:locale.
//
// Rules (Google Search Central, W3C):
// - every page is canonical to itself, never to its other-language twin;
// - hreflang only when the page exists in more than one language, as a full
//   reciprocal set that includes the page itself, plus x-default pointing at
//   the default-locale version;
// - og:locale is language_TERRITORY; og:locale:alternate only for real twins.

import { esc } from './html.mjs';

export function langHead({ site, origin, key, lang, path, noindex = false }) {
  const loc = site.lang(lang);
  const out = [];
  if (noindex) out.push('<meta name="robots" content="noindex">');
  else out.push(`<link rel="canonical" href="${esc(origin + path)}">`);
  const alts = key ? site.alternates(key) : [];
  if (!noindex && alts.length > 1) {
    if (!alts.some((a) => a.lang === lang && a.path === path)) {
      throw new Error(`seo: page ${path} (${lang}) is not in the alternates of route "${key}"`);
    }
    for (const a of alts) out.push(`<link rel="alternate" hreflang="${site.lang(a.lang).hreflang}" href="${esc(origin + a.path)}">`);
    const def = alts.find((a) => a.lang === site.defaultLocale) || alts[0];
    out.push(`<link rel="alternate" hreflang="x-default" href="${esc(origin + def.path)}">`);
  }
  out.push(`<meta property="og:locale" content="${loc.og}">`);
  if (alts.length > 1) for (const a of alts) if (a.lang !== lang) out.push(`<meta property="og:locale:alternate" content="${site.lang(a.lang).og}">`);
  return out.join('\n');
}
