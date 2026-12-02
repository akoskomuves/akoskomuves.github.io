// Writing generated files into the site root. Output is committed and served
// as-is (GitHub Pages, Firebase Hosting, Cloudflare Pages, Vercel static).

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';

export function files(root, { quiet = false } = {}) {
  const written = [];
  const write = (rel, content) => {
    const p = join(root, rel);
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, content);
    written.push(rel);
    if (!quiet) console.log('wrote', rel);
  };
  const read = (rel) => readFileSync(join(root, rel), 'utf8');
  const exists = (rel) => existsSync(join(root, rel));
  // Refuse to overwrite a hand-written page: generated pages carry a marker.
  const guard = (rel, marker) => {
    if (exists(rel) && !read(rel).includes(marker)) throw new Error(`${rel} exists and is hand-written; refusing to overwrite`);
  };
  return { write, read, exists, guard, written };
}

// sitemap.xml from [path, lastmod, priority] rows. hreflang lives in each
// page's <head>, so the sitemap stays a plain list (Google treats the two as
// equivalent; one is enough).
export function sitemapXml(origin, rows) {
  const urls = rows.map(([loc, mod, pri]) =>
    `  <url>\n    <loc>${origin}${loc}</loc>\n    <lastmod>${mod}</lastmod>\n    <priority>${pri}</priority>\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}
