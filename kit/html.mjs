// Small HTML helpers shared by every page template.

export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Absolute URL for a site path; full URLs pass through.
export const absolute = (origin, path) => (/^[a-z][a-z0-9+.-]*:/i.test(path) ? path : origin + path);

// JSON-LD block from a list of graph nodes.
export const jsonld = (nodes) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c')}</script>`;
