// The homepage, / and /hu/, in the original simple design (restored
// 2026-10-15). It has its own stylesheet (assets/home.css) and markup, not the
// shared page shell; head tags for language come from the kit.

import { SITE, EMAIL } from './data.mjs';
import { esc, jsonld, owner } from './layout.mjs';
import { langHead } from '../kit/seo.mjs';
import { site, t } from './site.mjs';
import { PILLARS, CLIENT_CASE, PREVIOUSLY } from './pages-studio.mjs';
import { HOME_CARDS } from './home-cards.mjs';
import { APPS_HU, OSS_HU, KIND_HU } from './content-hu.mjs';
import { THEME_BOOT, TOGGLE, SPRITE, SOCIAL, TOGGLE_JS } from './home-assets.mjs';

const COPY = {
  en: {
    title: 'Tall Poppy Studio — Akos Komuves, independent software studio',
    description: 'Tall Poppy Studio is an independent software studio in Budapest run by Akos Komuves: native iOS and Mac apps, web platforms, websites and AI tooling, including WikiCatch, NoteHunter, MeritValue and Rubin.',
    ogAlt: 'Tall Poppy Studio: native apps and AI tooling, by Akos Komuves',
    og: '/og/home.png',
    eyebrow: 'An independent software studio',
    subtitle: 'Mobile apps, web platforms, websites, AI systems. Built for the ones chasing extraordinary.',
    what: 'What we do', client: 'Client work', products: 'Products', previously: 'Previously', intro: 'Shipping with teams at —', about: 'About',
    caseTail: ' In delivery, launching 2026, with the iOS app to follow.',
    bio: `Tall Poppy Studio is an independent software studio founded by <em>Akos Komuves</em>. Building custom software, AI systems, websites and native apps for teams and individuals.`,
    contact: `For project enquiries, <a href="mailto:${EMAIL}">${EMAIL}</a>.`,
    toggle: 'Toggle dark mode',
    foot: [['Contact', '/contact/'], ['Legal details', '/contact/#legal']],
  },
  hu: {
    title: 'Tall Poppy Studio — független szoftverstúdió Budapesten',
    description: 'A Tall Poppy Studio független szoftverstúdió Budapesten: natív iOS- és Mac-appok, webplatformok, weboldalak és AI-eszközök, köztük a WikiCatch, a NoteHunter, a MeritValue és a Rubin.',
    ogAlt: 'Tall Poppy Studio: natív appok, weboldalak és AI-eszközök',
    og: '/og/hu-home.png',
    eyebrow: 'Független szoftverstúdió',
    subtitle: 'Mobilappok, webplatformok, weboldalak, AI-rendszerek. Azoknak, akik a rendkívülit keresik.',
    what: 'Szolgáltatások', client: 'Ügyfélmunka', products: 'Termékek', previously: 'Korábban', intro: 'Csapatok, amelyekkel dolgoztam —', about: 'Rólam',
    caseTail: ' Fejlesztés alatt, 2026-os indulással; az iOS-app később érkezik.',
    bio: `A Tall Poppy Studio független szoftverstúdió, alapítója <em>${esc(owner('hu'))}</em>. Egyedi szoftvert, AI-rendszereket, weboldalakat és natív appokat készít csapatoknak és magánszemélyeknek.`,
    contact: `Projekttel kapcsolatban írj a <a href="mailto:${EMAIL}">${EMAIL}</a> címre. <a href="/hu/weboldal-keszites/">Weboldalkészítés</a> · <a href="/hu/kapcsolat/">Kapcsolat</a>`,
    toggle: 'Sötét mód be- és kikapcsolása',
    foot: [['Kapcsolat', '/hu/kapcsolat/'], ['Impresszum', '/hu/kapcsolat/#impresszum']],
  },
};

const LINK_HU = { Support: 'Támogatás', Privacy: 'Adatvédelem', Terms: 'Feltételek', 'Visit App Store': 'App Store' };
const linkLabel = (lang, l) => {
  if (lang !== 'hu') return l;
  if (LINK_HU[l]) return LINK_HU[l];
  if (l.startsWith('Visit ')) return l.slice(6);
  if (l.endsWith(' page')) return `${l.slice(0, -5)} oldal (angolul)`;
  return l;
};
const isStudioPage = (href) => href.startsWith('/');

function card(c, lang) {
  const hu = lang === 'hu';
  const desc = hu ? (APPS_HU[c.slug] || OSS_HU[c.slug])?.desc || c.desc : c.desc;
  const enAttr = (href) => (hu && isStudioPage(href) ? ' hreflang="en"' : '');
  const icon = c.icon ? `
                        <a class="app-icon-wrap" href="${esc(c.href)}" tabindex="-1" aria-hidden="true">
                            <span class="app-icon">
                                <img src="/${c.icon}" alt="" width="64" height="64" loading="lazy">
                                <svg class="app-icon-border"><use href="#app-icon-stroke"/></svg>
                            </span>
                        </a>` : '';
  const title = c.href ? `<a href="${esc(c.href)}"${enAttr(c.href)}>${esc(c.title)}</a>` : esc(c.title);
  const chips = c.chips.map((x) => `<span class="chip">${esc(hu ? KIND_HU[x] || x : x)}</span>`).join('');
  const links = c.links.map(([l, h]) => `<a class="work-card-link" href="${esc(h)}"${enAttr(h)}>${esc(linkLabel(lang, l))} <span class="arrow">→</span></a>`).join('');
  const legal = c.legal ? `
                        <p class="card-legal">${c.legal.map(([l, h]) => `<a href="${esc(h)}"${enAttr(h)}>${esc(linkLabel(lang, l))}</a>`).join(' · ')}</p>` : '';
  return `
                    <article class="work-card">${icon}
                        <h3 class="work-card-title">${title}</h3>
                        <p class="chips">${chips}</p>
                        <p class="work-card-desc">${esc(desc)}</p>
                        <div class="work-card-links">${links}</div>${legal}
                    </article>
`;
}

const indent = (s, n) => s.split('\n').map((l) => (l ? ' '.repeat(n) + l : l)).join('\n');

export function homePage(lang = 'en') {
  const c = COPY[lang];
  const path = site.path('home', lang);
  const other = lang === 'hu' ? 'en' : 'hu';
  const cc = CLIENT_CASE[lang];
  const ld = [{
    '@type': 'Organization', '@id': `${SITE}/#org`, name: 'Tall Poppy Studio', url: `${SITE}/`, logo: `${SITE}/logo.png`,
    description: 'An independent software studio in Budapest building native apps, web platforms, websites and AI tooling.',
    email: EMAIL, founder: { '@type': 'Person', name: 'Akos Komuves' },
    sameAs: ['https://x.com/AkosKomuves', 'https://github.com/akoskomuves', 'https://www.linkedin.com/company/tall-poppy-studio/'],
  }, { '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: 'Tall Poppy Studio', inLanguage: ['en', 'hu'], publisher: { '@id': `${SITE}/#org` } },
  { '@type': 'WebPage', url: `${SITE}${path}`, name: c.title, inLanguage: lang, isPartOf: { '@id': `${SITE}/#site` } }];
  const pillars = PILLARS[lang].map(([title, body], i) => `
                    <div class="pillar">
                        <p class="eyebrow">${String(i + 1).padStart(2, '0')}</p>
                        <h3 class="pillar-title">${esc(title)}</h3>
                        <p class="pillar-body">${body}</p>
                    </div>`).join('');
  const prev = PREVIOUSLY[lang].map(([title, meta, body]) => `
                <div class="split-row">
                    <div>
                        <h3 class="split-title">${esc(title)}</h3>
                        <p class="split-meta">${esc(meta)}</p>
                    </div>
                    <div>
                        <p class="split-body">${esc(body)}</p>
                    </div>
                </div>`).join('');
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(c.title)}</title>
    <meta name="description" content="${esc(c.description)}">
${indent(langHead({ site, origin: SITE, key: 'home', lang, path }), 4)}

    <!-- Open Graph -->
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Tall Poppy Studio">
    <meta property="og:title" content="${esc(c.title)}">
    <meta property="og:description" content="${esc(c.description)}">
    <meta property="og:url" content="${SITE}${path}">
    <meta property="og:image" content="${SITE}${c.og}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${esc(c.ogAlt)}">

    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(c.title)}">
    <meta name="twitter:description" content="${esc(c.description)}">
    <meta name="twitter:image" content="${SITE}${c.og}">
    <meta name="twitter:creator" content="@AkosKomuves">

    ${jsonld(ld)}

    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..600&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
    <meta name="theme-color" content="#FAF9F5" media="(prefers-color-scheme: light)">
    <meta name="theme-color" content="#141413" media="(prefers-color-scheme: dark)">
${indent(THEME_BOOT, 4)}
    <link rel="stylesheet" href="/assets/home.css">
</head>
<body>
    <a class="lang-link" href="${site.path('home', other)}" hreflang="${other}" lang="${other}">${esc(t(lang, 'lang.switch'))}</a>
${indent(TOGGLE.replace('aria-label="Toggle dark mode"', `aria-label="${esc(c.toggle)}"`), 4)}

${indent(SPRITE, 4)}

    <header class="site-hero">
        <div class="container">
            <p class="eyebrow">${esc(c.eyebrow)}</p>
            <h1 class="hero-title">Tall Poppy Studio</h1>
            <p class="hero-subtitle">${esc(c.subtitle)}</p>
        </div>
    </header>

    <main>
        <div class="container">
            <section class="practice-section">
                <div class="section-header">
                    <h2 class="eyebrow">${esc(c.what)}</h2>
                    <hr>
                </div>

                <div class="pillars">${pillars}
                </div>
            </section>

            <section class="clients-section">
                <div class="section-header">
                    <h2 class="eyebrow">${esc(c.client)}</h2>
                    <hr>
                </div>

                <div class="split-row">
                    <div>
                        <h3 class="split-title">${esc(cc.title)}</h3>
                        <p class="split-meta">${esc(cc.meta)}</p>
                    </div>
                    <div>
                        <p class="split-body">${esc(cc.body + c.caseTail)}</p>
                        <p class="split-scope">${esc(cc.scope)}</p>
                    </div>
                </div>
            </section>

            <section class="work-section">
                <div class="section-header">
                    <h2 class="eyebrow">${esc(c.products)}</h2>
                    <hr>
                </div>

                <div class="work-grid">${HOME_CARDS.map((x) => card(x, lang)).join('')}                </div>
            </section>
            <section class="track-section">
                <div class="section-header">
                    <h2 class="eyebrow">${esc(c.previously)}</h2>
                    <hr>
                </div>
                <p class="section-intro">${esc(c.intro)}</p>${prev}
            </section>
            <section class="about-section">
                <div class="section-header">
                    <h2 class="eyebrow">${esc(c.about)}</h2>
                    <hr>
                </div>
                <div class="about-content">
                    <p class="about-bio">${c.bio}</p>
                    <p class="about-contact">${c.contact}</p>
${indent(lang === 'hu' ? SOCIAL.replace('aria-label="Email"', 'aria-label="E-mail"') : SOCIAL, 20)}
                </div>
            </section>
        </div>
    </main>
    <footer>
        <div class="container">
            <div class="footer-row">
                <p>&copy; 2026 Tall Poppy Studio</p>
                <nav class="footer-links" aria-label="${lang === 'hu' ? 'Lábléc' : 'Footer'}">${c.foot.map(([l, h]) => `<a href="${h}">${esc(l)}</a>`).join('')}</nav>
            </div>
        </div>
    </footer>
${indent(TOGGLE_JS, 4)}
</body>
</html>
`;
}
