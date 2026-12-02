// Static build for tallpoppystudio.com. No dependencies: `node scripts/build.mjs`.
// Writes generated HTML/text into the repo; the output is committed and served
// as-is by GitHub Pages. Generic pieces (languages, hreflang, formatting, file
// output) come from the vendored site kit in kit/ (see kit/README.md); this
// folder holds only what is specific to this site. English lives at the root,
// Hungarian under /hu/ (routes in scripts/site.mjs). Hand-written pages
// (notehunter, gaiwan, tuuvi, rubin legal pages, trip) are never touched
// except the sitemap entry.
//
// The Hungarian impresszum must be complete before publishing: the build
// stops while any legal field in data.mjs is still null, unless run with
// --draft (for local previews only; never commit a --draft build).
// Re-render share cards with `node scripts/og.mjs` after changing names or
// taglines, and QR codes with scripts/qr.mjs after changing App Store ids.
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { APPS, OSS, SITE, UPDATED } from './data.mjs';
import * as P from './pages.mjs';
import * as W from './writing.mjs';
import { head, wordmark } from './brand.mjs';
import { files, sitemapXml } from '../kit/files.mjs';
import { homePage } from './home.mjs';
import { site } from './site.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BUILT = '2026-12-02'; // lastmod for the pages added with the Hungarian site
if (P.LEGAL_MISSING.length && !process.argv.includes('--draft')) {
  throw new Error(`Impresszum incomplete (${P.LEGAL_MISSING.join(', ')}): fill LEGAL in scripts/data.mjs, or pass --draft for a local preview`);
}
const { write, read } = files(ROOT);
// ---- sitemap ---------------------------------------------------------------
// Pages listed here are public and indexable. /trip/ and the notehunter
// campaign redirects (/notehunter/go/*) are deliberately left out.
export const SITEMAP = [
  ['/', UPDATED, '1.0'],
  ['/gaiwan/', UPDATED, '0.8'], ['/gaiwan/privacy/', '2026-10-21', '0.4'],
  ['/tuuvi/', UPDATED, '0.7'], ['/tuuvi/privacy/', '2026-09-23', '0.4'],
  ['/notehunter/', UPDATED, '0.8'], ['/notehunter/support/', UPDATED, '0.5'],
  ['/notehunter/privacy/', UPDATED, '0.4'], ['/notehunter/beta/', UPDATED, '0.4'],
  ['/rubin/support/', '2026-11-13', '0.5'], ['/rubin/privacy/', '2026-11-13', '0.4'],
];

function buildSitemap(extra = []) {
  write('sitemap.xml', sitemapXml(SITE, SITEMAP.concat(extra)));
}

// Download/star counts for /open-source/, fetched at build time. Optional:
// on any failure the page just leaves the numbers out.
async function ossStats() {
  const get = async (u) => { try { const r = await fetch(u, { headers: { 'user-agent': 'tallpoppystudio-build' }, signal: AbortSignal.timeout(8000) }); return r.ok ? r.json() : null; } catch { return null; } };
  const out = {};
  await Promise.all(OSS.map(async (o) => {
    const s = {};
    if (o.npm) {
      const d = await get(`https://api.npmjs.org/downloads/point/last-month/${o.npm}`);
      const m = await get(`https://registry.npmjs.org/${o.npm.replace('/', '%2f')}`);
      if (d?.downloads) { s.downloads = d.downloads; s.source = 'npm'; }
      if (m?.['dist-tags']?.latest) s.version = m['dist-tags'].latest;
    }
    if (o.pypi) {
      const d = await get(`https://pypistats.org/api/packages/${o.pypi}/recent`);
      const m = await get(`https://pypi.org/pypi/${o.pypi}/json`);
      if (d?.data?.last_month) { s.downloads = d.data.last_month; s.source = 'PyPI'; }
      if (m?.info?.version) s.version = m.info.version;
    }
    const gh = (o.links.find(([l]) => l === 'GitHub') || [])[1];
    if (gh) {
      const r = await get(gh.replace('https://github.com/', 'https://api.github.com/repos/'));
      if (r?.stargazers_count) s.stars = r.stargazers_count;
    }
    out[o.slug] = s;
  }));
  return out;
}

const hubs = APPS.filter((a) => a.hub !== 'existing' && a.hub !== 'none');
for (const a of hubs) {
  if (existsSync(join(ROOT, a.slug, 'index.html')) && !read(`${a.slug}/index.html`).includes('<link rel="stylesheet" href="/assets/site.css">')) {
    throw new Error(`${a.slug}/index.html exists and is hand-written; refusing to overwrite`);
  }
  write(`${a.slug}/index.html`, P.hubPage(a));
}
write('apps/index.html', P.appsPage('en'));
write('work/index.html', P.workPage('en'));
const stats = await ossStats();
write('open-source/index.html', P.ossPage(stats));
// Pages in both languages (route keys in scripts/site.mjs).
for (const lang of ['en', 'hu']) {
  const at = (key) => site.path(key, lang).slice(1) + 'index.html';
  write(at('home'), homePage(lang));
  write(at('about'), P.aboutPage(lang));
  write(at('websites'), P.websitesPage(lang));
  write(at('contact'), P.contactPage(lang));
  if (lang === 'hu') { write(at('apps'), P.appsPage(lang)); write(at('work'), P.workPage(lang)); }
}
site.report();
write('now/index.html', P.nowPage());
write('press/index.html', P.pressPage());
write('404.html', P.notFoundPage());
write('badge/index.html', P.badgePage());
write('badge/badge.svg', P.badgeSvg(false));
write('badge/badge-dark.svg', P.badgeSvg(true));
write('badge/snippet.html', P.badgeSnippet() + '\n');
for (const p of W.POSTS) write(`writing/${p.slug}/index.html`, W.postPage(p, read(p.source)));
write('writing/index.html', W.indexPage(W.POSTS));
write('llms.txt', P.llmsTxt(W.POSTS));
write('robots.txt', P.robotsTxt());
write('favicon.svg', head() + '\n');
write('press/tall-poppy-mark.svg', wordmark() + '\n');

buildSitemap([
  ['/apps/', UPDATED, '0.9'],
  ...hubs.map((a) => [`/${a.slug}/`, UPDATED, '0.7']),
  ['/work/', UPDATED, '0.8'], ['/websites/', BUILT, '0.8'], ['/open-source/', UPDATED, '0.7'], ['/about/', UPDATED, '0.8'],
  ['/contact/', BUILT, '0.5'],
  ...['home', 'apps', 'work', 'websites', 'about', 'contact'].map((k) => [site.path(k, 'hu'), BUILT, k === 'home' ? '0.9' : '0.7']),
  ['/now/', UPDATED, '0.6'], ['/press/', UPDATED, '0.4'], ['/badge/', UPDATED, '0.3'],
  ...(W.POSTS.length ? [['/writing/', W.POSTS[0].date, '0.7']] : []), ...W.POSTS.map((p) => [`/writing/${p.slug}/`, p.date, '0.7']),
]);
