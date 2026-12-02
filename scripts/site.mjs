// Site configuration for the kit: languages, the pages that exist in more
// than one language (route keys), and the UI strings around page content.
// Long page copy lives with each page template; only the chrome is here.
//
// Hungarian copy uses tegezés everywhere (decided 2026-12-02), sentence-case
// headings, „…” quotes and spaced en dashes.

import { i18n } from '../kit/i18n.mjs';
import { fmt } from '../kit/format.mjs';
import { SITE } from './data.mjs';

export const LOCALES = {
  en: { prefix: '', hreflang: 'en', og: 'en_US', intl: 'en-GB', name: 'English', html: 'en' },
  hu: { prefix: '/hu', hreflang: 'hu', og: 'hu_HU', intl: 'hu-HU', name: 'Magyar', html: 'hu' },
};

// Pages in both languages. Hungarian slugs are ASCII on purpose.
export const ROUTES = {
  home: { en: '/', hu: '/hu/' },
  apps: { en: '/apps/', hu: '/hu/appok/' },
  work: { en: '/work/', hu: '/hu/munkak/' },
  websites: { en: '/websites/', hu: '/hu/weboldal-keszites/' },
  about: { en: '/about/', hu: '/hu/rolam/' },
  contact: { en: '/contact/', hu: '/hu/kapcsolat/' },
};

const STRINGS = {
  en: {
    'skip': 'Skip to content',
    'home': 'Home',
    'brand.home': 'Tall Poppy Studio, home',
    'theme': 'Dark mode',
    'nav.label': 'Main',
    'nav.apps': 'Apps', 'nav.work': 'Work', 'nav.websites': 'Websites', 'nav.oss': 'Open source',
    'nav.writing': 'Writing', 'nav.about': 'About', 'nav.contact': 'Contact', 'nav.now': 'Now',
    'foot.tagline': 'An independent software studio in Budapest, run by Akos Komuves.',
    'foot.apps': 'Apps', 'foot.allApps': 'All apps', 'foot.support': 'Support', 'foot.everyApp': 'Every app',
    'foot.supportFor': '{name} support', 'foot.studio': 'Studio', 'foot.clientWork': 'Client work',
    'foot.press': 'Press kit', 'foot.badge': 'Studio badge', 'foot.legal': 'Legal details',
    'foot.place': 'Budapest, Hungary',
    'lang.switch': 'Magyar', 'lang.switchLabel': 'Ez az oldal magyarul',
    'link.support': 'Support', 'link.privacy': 'Privacy', 'link.terms': 'Terms',
  },
  hu: {
    'skip': 'Ugrás a tartalomra',
    'home': 'Főoldal',
    'brand.home': 'Tall Poppy Studio, főoldal',
    'theme': 'Sötét mód',
    'nav.label': 'Fő menü',
    'nav.apps': 'Appok', 'nav.work': 'Munkák', 'nav.websites': 'Weboldalkészítés', 'nav.oss': 'Nyílt forráskód',
    'nav.writing': 'Írások', 'nav.about': 'Rólam', 'nav.contact': 'Kapcsolat', 'nav.now': 'Most',
    'foot.tagline': 'Független szoftverstúdió Budapesten, {owner} vezetésével.',
    'foot.apps': 'Appok', 'foot.allApps': 'Összes app', 'foot.support': 'Ügyfélszolgálat', 'foot.everyApp': 'Minden app',
    'foot.supportFor': '{name} támogatás', 'foot.studio': 'Stúdió', 'foot.clientWork': 'Ügyfélmunkák',
    'foot.press': 'Sajtóanyag', 'foot.badge': 'Stúdiójelvény', 'foot.legal': 'Impresszum',
    'foot.place': 'Budapest',
    'foot.english': 'angolul',
    'lang.switch': 'English', 'lang.switchLabel': 'This page in English',
    'link.support': 'Támogatás', 'link.privacy': 'Adatvédelem', 'link.terms': 'Feltételek',
  },
};

export const site = i18n({ defaultLocale: 'en', locales: LOCALES, strings: STRINGS, routes: { ...ROUTES }, strict: true });
export const t = site.t;
export const f = (lang) => fmt(LOCALES[lang].intl);
export const ORIGIN = SITE;
