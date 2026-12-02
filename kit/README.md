# Tall Poppy site kit

A small, dependency-free toolkit for static, multilingual marketing sites, built with Node (ESM) and plain HTML templates. The generated output is committed and served as-is, so any static host works: GitHub Pages, Firebase Hosting, Cloudflare Pages, or Vercel static.

Version: see `VERSION`. First used on tallpoppystudio.com, 2026-12-02 (ADM-30).

## What's in it

| File | What it does |
|---|---|
| `i18n.mjs` | Languages, route keys that tie the language versions of a page together, UI strings with fallback, and a strict mode that fails the build on missing strings |
| `seo.mjs` | Language head tags: self-canonical, reciprocal `hreflang` plus `x-default`, `og:locale` and its alternates |
| `format.mjs` | `Intl`-based dates, numbers, money, lists and plurals per locale, plus `typoHu()` for Hungarian quotes and dashes |
| `html.mjs` | `esc`, `absolute`, `jsonld` |
| `files.mjs` | Writes output files (with a guard against overwriting hand-written pages) and builds `sitemap.xml` |

## Rules it encodes

These come from the research in `~/Documents/self/websites/research/builder-i18n-hungarian.md`.

- **Default language at the root, others under a prefix** (`/hu/`). Localized slugs are fine; keep them ASCII.
- **hreflang only for pages that exist in more than one language.** Every version lists all versions, including itself, plus `x-default` pointing at the default-language page. Never canonicalize across languages.
- **No redirects by browser language.** The language switch is a plain text link to the twin page, or to the other language's home. No flags.
- **Don't publish shells.** A translated menu around untranslated text is duplicate content. Pages that exist in one language only stay single-language.
- **Hungarian conventions:**
  - Dates as `2026. december 2.`, numbers as `1 234 567,89`, money as `12 990 Ft`.
  - „…” quotes, with »…« for quotes inside quotes.
  - A spaced en dash for a break in a sentence.
  - Sentence-case headings.
  - Tegezés or magázás, but one of them across the whole site.

## Using it in a site

```js
import { i18n } from './kit/i18n.mjs';
import { langHead } from './kit/seo.mjs';
import { fmt } from './kit/format.mjs';
import { files, sitemapXml } from './kit/files.mjs';

const site = i18n({
  defaultLocale: 'en',
  locales: {
    en: { prefix: '', hreflang: 'en', og: 'en_US', intl: 'en-GB', name: 'English' },
    hu: { prefix: '/hu', hreflang: 'hu', og: 'hu_HU', intl: 'hu-HU', name: 'Magyar' },
  },
  routes: { home: { en: '/', hu: '/hu/' }, about: { en: '/about/', hu: '/hu/rolam/' } },
  strings: { en: { 'nav.about': 'About' }, hu: { 'nav.about': 'Rólam' } },
  strict: true,
});
// In each page's <head>:
langHead({ site, origin: 'https://example.com', key: 'about', lang: 'hu', path: '/hu/rolam/' });
// At the end of the build:
site.report(); // throws in strict mode if a string is missing
```

tallpoppystudio.com is the reference site: see `scripts/site.mjs` (configuration), `scripts/layout.mjs` (page shell) and `scripts/build.mjs`.

## Sharing it between sites

Sites keep a **vendored copy** of this folder, `kit/`, with `kit/VERSION` stating which version it is.

- **Never edit `kit/` inside a site.** Fix it at the source, bump `VERSION`, note the change below, then copy the folder into each site that should get it.
- When there are several sites, move the kit into its own repository with tagged versions, and pull it in with a small sync script or `git subtree --squash`.
- Don't use git submodules.
- Consider an npm git dependency only at about 6+ sites.

**Why not Astro or Eleventy (2026-12):**
- Neither ships string dictionaries or Hungarian formatting.
- Both bring an npm dependency tree and yearly breaking releases to every site.
- The whole kit is about 250 lines that an agent can read in full.

Reconsider if the sites need components or islands, an image pipeline or MDX, or once the kit grows past about 2,000 lines.

## Changelog

- **0.1.0 (2026-12-02):** first version, extracted from the tallpoppystudio.com builder: i18n with route keys and strict strings, language head tags, Intl formatting, Hungarian typography, file output and sitemap.
