// Languages, page routes and UI strings for a multilingual static site.
//
//   const site = i18n({
//     defaultLocale: 'en',
//     locales: {
//       en: { prefix: '', hreflang: 'en', og: 'en_US', intl: 'en-GB', name: 'English' },
//       hu: { prefix: '/hu', hreflang: 'hu', og: 'hu_HU', intl: 'hu-HU', name: 'Magyar' },
//     },
//     strings: { en: { 'nav.apps': 'Apps' }, hu: { 'nav.apps': 'Appok' } },
//     routes: { work: { en: '/work/', hu: '/hu/munkak/' } },
//   });
//   site.t('hu', 'nav.apps')          -> 'Appok'
//   site.path('work', 'hu')           -> '/hu/munkak/'
//   site.alternates('work')           -> [{ lang: 'en', path: '/work/' }, { lang: 'hu', path: '/hu/munkak/' }]
//
// A route key ties the language versions of one page together (like Hugo's
// translationKey). Pages that exist in one language only simply have one
// entry, and get no hreflang. Missing strings fall back to the default
// language and are reported by site.report(); with strict: true the report
// throws, so a build can refuse to ship untranslated UI.

export function i18n({ defaultLocale, locales, strings = {}, routes = {}, strict = false }) {
  if (!locales[defaultLocale]) throw new Error(`i18n: default locale "${defaultLocale}" is not in locales`);
  const missing = new Set();

  const t = (lang, key, vars) => {
    let s = strings[lang]?.[key];
    if (s == null) {
      if (lang !== defaultLocale) missing.add(`${lang}:${key}`);
      s = strings[defaultLocale]?.[key];
    }
    if (s == null) { missing.add(`${defaultLocale}:${key}`); return key; }
    return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : s;
  };

  const route = (key, paths) => {
    for (const lang of Object.keys(paths)) {
      if (!locales[lang]) throw new Error(`i18n: route "${key}" uses unknown locale "${lang}"`);
      const prefix = locales[lang].prefix;
      if (prefix && !paths[lang].startsWith(prefix + '/')) throw new Error(`i18n: route "${key}" path ${paths[lang]} must start with ${prefix}/`);
    }
    routes[key] = { ...(routes[key] || {}), ...paths };
  };

  const path = (key, lang) => {
    const p = routes[key]?.[lang];
    if (!p) throw new Error(`i18n: no "${lang}" path for route "${key}"`);
    return p;
  };

  const has = (key, lang) => Boolean(routes[key]?.[lang]);

  // Every language version of a route, default locale first.
  const alternates = (key) => {
    const r = routes[key] || {};
    const langs = Object.keys(locales).filter((l) => r[l]);
    return langs.sort((a, b) => (a === defaultLocale ? -1 : b === defaultLocale ? 1 : 0)).map((lang) => ({ lang, path: r[lang] }));
  };

  // Where a language switch should go from this page: the twin page if it
  // exists, else that language's home route ('home' by convention).
  const switchTo = (key, toLang) => (has(key, toLang) ? path(key, toLang) : (routes.home?.[toLang] || (locales[toLang].prefix || '') + '/'));

  const report = () => {
    if (!missing.size) return [];
    const list = [...missing].sort();
    const msg = `i18n: ${list.length} missing string(s): ${list.join(', ')}`;
    if (strict) throw new Error(msg);
    console.warn(msg);
    return list;
  };

  return { defaultLocale, locales, routes, t, route, path, has, alternates, switchTo, report, lang: (l) => locales[l] };
}
