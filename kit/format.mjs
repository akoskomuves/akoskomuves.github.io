// Locale-aware formatting through Intl (Node ships full ICU), so dates and
// numbers come out right per language without hand-written rules:
//   fmt('hu-HU').date('2026-12-02')     -> '2026. december 2.'
//   fmt('hu-HU').number(1234567.89)     -> '1 234 567,89'   (4-digit numbers stay ungrouped)
//   fmt('hu-HU').money(12990, 'HUF')    -> '12 990 Ft'
//   fmt('en-GB').date('2026-12-02')     -> '2 December 2026'
//   fmt('hu-HU').list(['iOS', 'web'])   -> 'iOS és web'

export function fmt(intl) {
  return {
    date: (iso, style = 'long') => new Intl.DateTimeFormat(intl, { dateStyle: style, timeZone: 'UTC' }).format(new Date(iso + (iso.length === 10 ? 'T12:00:00Z' : ''))),
    number: (n, opts) => new Intl.NumberFormat(intl, opts).format(n),
    money: (n, currency, opts) => new Intl.NumberFormat(intl, { style: 'currency', currency, maximumFractionDigits: currency === 'HUF' ? 0 : 2, ...opts }).format(n),
    list: (items, type = 'conjunction') => new Intl.ListFormat(intl, { style: 'long', type }).format(items),
    plural: (n, forms) => forms[new Intl.PluralRules(intl).select(n)] ?? forms.other,
  };
}

// Hungarian typography (AkH 12) for plain text: „…” quotes, »…« inside them,
// and a spaced en dash for a thought break. Apply to text, not to HTML.
export function typoHu(text) {
  let depth = 0;
  return String(text)
    .replace(/ - /g, ' – ')
    .replace(/"/g, (m, i, s) => {
      const opening = i === 0 || /[\s(\[–—]/.test(s[i - 1]);
      if (opening) return depth++ % 2 ? '»' : '„';
      return --depth % 2 ? '«' : '”';
    });
}
