// Every generated page except the homepage. Imported by build.mjs.
import { APPS, OSS, GROUPS, STATUS, SITE, EMAIL, UPDATED, appStoreUrl } from './data.mjs';
import { page, esc, abs, ORG, PERSON, breadcrumbs, supportHref } from './layout.mjs';
import { t } from './site.mjs';
import { KIND_HU, APPS_HU, OSS_HU } from './content-hu.mjs';
import { rowsHtml } from './pages-studio.mjs';
export { appsPage, workPage, websitesPage, aboutPage, contactPage, PREVIOUSLY, PILLARS, CLIENT_CASES, rowsHtml, LEGAL_MISSING } from './pages-studio.mjs';

const UPDATED_HUMAN = new Date(UPDATED + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export { UPDATED_HUMAN };

// One plain, answer-first definition per app (GEO: "X is a … that …").
const WHAT = {
  wikicatch: 'a fishing spots map app for iPhone',
  wikihunt: 'a GPS hunting map app for iPhone',
  notehunter: 'an ear training and music theory app for iPhone, iPad and Mac',
  meritvalue: 'a stock valuation service on the web and iPhone that computes intrinsic value from SEC filings',
  kufu: 'a workout tracker for iPhone and Apple Watch that combines gym strength training with calisthenics',
  'invention-capture': 'an iPhone app that turns a spoken description and photos of an invention into a structured invention disclosure, on the device',
  kotone: 'a website for listening to traditional music of Japan and China from public-domain and Creative Commons recordings',
  shrd: 'a taxi-sharing app for iPhone and Android',
  gaiwan: 'a gongfu tea timer and tea journal for iPhone',
  tuuvi: 'a sun care app for families on iPhone',
  rubin: 'an iPhone camera app for open gate video and RAW photos',
  tanpalya: 'a Hungarian driving-test app for iPhone and Android that shows the official exam routes on a map',
  kumano: 'a free web planner for walking the Kumano Kodo pilgrimage trail in Japan',
  kranked: 'an App Store keyword tracker for iPhone',
  wikibubbles: 'a dive and snorkel site app for iPhone and Android',
};
export const what = (a) => WHAT[a.slug] || a.tagline;
// Shorten to whole sentences (or whole words) within max characters.
export function clip(text, max) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const dot = cut.lastIndexOf('. ');
  return dot > max * 0.5 ? cut.slice(0, dot + 1) : cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '') + '\u2026';
}

export const hubHref = (a) => (a.hub === 'none' ? a.url : `/${a.slug}/`);
export const iconImg = (a, size = 56) =>
  `<span class="icon" style="--s:${size}px"><img src="/img/apps/${a.slug}.webp" alt="" width="${size}" height="${size}"${size >= 88 ? "" : " loading=\"lazy\""} decoding="async"></span>`;
export const kindOf = (a, lang = 'en') => (lang === 'hu' && KIND_HU[a.kind]) || a.kind;
export const taglineOf = (a, lang = 'en') => (lang === 'hu' && (APPS_HU[a.slug] || OSS_HU[a.slug])?.tagline) || a.tagline;
export const chips = (a, lang = 'en') => `<ul class="chips" aria-label="${lang === 'hu' ? 'Kategória és platformok' : 'Category and platforms'}"><li class="chip">${esc(kindOf(a, lang))}</li>${a.platforms.map((p) => `<li class="chip">${esc(p)}</li>`).join('')}</ul>`;
const supportOf = (a) => a.support || `mailto:${EMAIL}?subject=${encodeURIComponent(a.name + ' support')}`;
const platformAttr = (a) => a.platforms.map((p) => ({ iOS: 'iphone', iPadOS: 'iphone', watchOS: 'iphone', macOS: 'mac', Web: 'web', Android: 'android', MCP: 'mcp', 'Claude Code skill': 'mcp', 'Agent skills': 'mcp' }[p])).filter(Boolean).join(' ');
const storeBadge = (a, ct) => `<a class="store-badge" href="${esc(appStoreUrl(a.appStoreId, ct))}">
  <img class="on-light" src="/notehunter/img/app-store-badge.svg" alt="Download ${esc(a.name)} on the App Store" width="132" height="44">
  <img class="on-dark" src="/notehunter/img/app-store-badge-white.svg" alt="Download ${esc(a.name)} on the App Store" width="132" height="44"></a>`;
export const phone = (a, eager = false) => a.shot
  ? `<div class="phone"><img src="/img/shots/${a.shot}.webp" alt="${esc(a.shotAlt)}" width="480" height="1043"${eager ? '' : ' loading="lazy"'} decoding="async"></div>` : '';

// App card used on /apps/ (and the homepage long tail).
export function appCard(a, ct = 'studio-apps', lang = 'en') {
  const ext = /^https?:/.test(a.url);
  const hu = lang === 'hu' ? ' hreflang="en"' : '';
  const links = [
    ext && a.hub !== 'none' ? `<a href="${esc(a.url)}">${esc(a.urlLabel)}</a>` : '',
    a.appStoreId && !a.externalStore ? `<a href="${esc(appStoreUrl(a.appStoreId, ct))}">App Store</a>` : '',
    a.externalStore ? `<a href="${esc(a.url)}">App Store</a>` : '',
    a.play ? `<a href="${esc(a.play)}">Google Play</a>` : '',
    a.status !== 'archived' ? `<a href="${esc(supportHref(a))}">${esc(t(lang, 'link.support'))}</a>` : '',
    a.privacy ? `<a href="${esc(a.privacy)}">${esc(t(lang, 'link.privacy'))}</a>` : '',
  ].filter(Boolean).join('');
  return `<article class="card reveal" id="app-${a.slug}" data-slug="${a.slug}" data-platforms="${platformAttr(a)}" data-status="${a.status}">
  <div class="card-top">${iconImg(a)}<div><h3><a href="${esc(hubHref(a))}"${a.hub === 'none' ? '' : hu}>${esc(a.name)}</a></h3></div></div>
  ${chips(a, lang)}
  <p class="tag">${esc(taglineOf(a, lang))}</p>
  <p class="links">${links}</p>
</article>`;
}

export function ossCard(o, lang = 'en') {
  const links = o.links.map(([l, u]) => `<a href="${esc(u)}">${esc(l)}</a>`).join('');
  return `<article class="card reveal" id="app-${o.slug}" data-slug="${o.slug}" data-platforms="mcp" data-status="${o.status}">
  <div class="card-top"><span class="icon icon-oss" aria-hidden="true">{ }</span><div><h3><a href="/open-source/#${o.slug}"${lang === 'hu' ? ' hreflang="en"' : ''}>${esc(o.name)}</a></h3></div></div>
  <ul class="chips"><li class="chip">${lang === 'hu' ? 'Nyílt forráskód' : 'Open source'}</li><li class="chip">${esc(o.platforms[0])}</li><li class="chip">${esc(o.license)}</li></ul>
  <p class="tag">${esc(taglineOf(o, lang))}</p>
  <p class="links">${links}</p>
</article>`;
}

// ---------------------------------------------------------------- JSON-LD
export function appLd(a) {
  const type = a.web && !a.appStoreId ? 'WebApplication' : (a.mac ? 'SoftwareApplication' : 'MobileApplication');
  const os = a.platforms.filter((p) => !['MCP', 'Web'].includes(p)).join(', ') || undefined;
  const sameAs = [/^https?:/.test(a.url) ? a.url : null, a.appStoreId ? `https://apps.apple.com/app/id${a.appStoreId}` : null, a.play || null].filter(Boolean);
  const node = {
    '@type': type,
    '@id': `${SITE}/${a.slug}/#app`,
    name: a.name,
    description: `${a.name} is ${what(a)}. ${a.desc}`,
    url: a.hub === 'none' ? a.url : `${SITE}/${a.slug}/`,
    applicationCategory: a.category,
    image: `${SITE}/img/apps/${a.slug}.webp`,
    publisher: { '@id': `${SITE}/#org` },
    author: { '@id': `${SITE}/about/#akos` },
  };
  if (os) node.operatingSystem = os;
  if (type === 'WebApplication') node.browserRequirements = 'Requires a modern web browser';
  if (sameAs.length) node.sameAs = sameAs;
  if (a.shot) node.screenshot = `${SITE}/img/shots/${a.shot}.webp`;
  if (a.appStoreId) node.offers = { '@type': 'Offer', price: '0', priceCurrency: 'USD', url: `https://apps.apple.com/app/id${a.appStoreId}` };
  return node;
}

// ---------------------------------------------------------------- hub page
export function hubPage(a) {
  const ext = /^https?:/.test(a.url);
  const primary = ext ? `<a class="btn btn-primary" href="${esc(a.url)}">Visit ${esc(a.urlLabel)} <span class="arr" aria-hidden="true">→</span></a>` : '';
  const store = a.appStoreId ? `${storeBadge(a, `studio-hub-${a.slug}`)}
  <span class="qr"><img src="/img/qr/${a.slug}.svg" alt="" width="84" height="84" style="background:#fff;padding:6px;border-radius:8px"> Scan to open on your iPhone</span>` : '';
  const play = a.play ? `<a class="btn btn-ghost" href="${esc(a.play)}">Get it on Google Play</a>` : '';
  const note = a.note ? `<p class="muted">${a.note}</p>` : '';
  const price = a.price || (a.appStoreId ? 'Free download on the App Store' : '');
  const priceRow = price ? `<dt>Price</dt><dd>${price}</dd>` : '';
  const supportRow = a.support
    ? `<dt>Support</dt><dd><a href="${esc(a.support)}">${esc(a.support.replace(/^https?:\/\/(www\.)?/, ''))}</a>, or write to <a href="mailto:${EMAIL}">${EMAIL}</a></dd>`
    : `<dt>Support</dt><dd>Write to <a href="${esc(supportOf(a))}">${EMAIL}</a>. Say which device and OS version you use and what happened; a person replies.</dd>`;
  const body = `<div class="wrap narrow">
  <section class="page-hero">
    <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/apps/">Apps</a></li><li aria-current="page">${esc(a.name)}</li></ol></nav>
    <div class="hub-head">${iconImg(a, 88)}<div><p class="eyebrow accent">A Tall Poppy Studio app</p><h1 style="margin:0">${esc(a.name)}</h1></div></div>
    ${chips(a)}
    <p class="lede" style="margin-top:1.25rem"><strong>${esc(a.name)} is ${esc(what(a))}.</strong> ${esc(a.desc)}</p>
    ${note}
    <div class="btns" style="margin-top:1.75rem">${primary}${store}${play}</div>
  </section>
  ${a.shot ? `<div class="hub-shots reveal">${phone(a, true)}</div>` : ''}
  <section class="section prose" style="padding-top:1.5rem">
    <h2 id="support">Support, privacy and terms</h2>
    <dl class="facts">
      ${supportRow}
      ${a.privacy ? `<dt>Privacy</dt><dd><a href="${esc(a.privacy)}">Privacy policy</a></dd>` : ''}
      ${a.terms ? `<dt>Terms</dt><dd><a href="${esc(a.terms)}">Terms of use</a></dd>` : ''}
    </dl>
    <h2>Details</h2>
    <dl class="facts">
      <dt>Platforms</dt><dd>${a.platforms.map(esc).join(', ')}</dd>
      <dt>Status</dt><dd>${STATUS[a.status]}</dd>
      ${priceRow}
      <dt>Category</dt><dd>${esc(a.kind)}</dd>
      <dt>Made by</dt><dd><a href="/about/">Akos Komuves</a>, Tall Poppy Studio, Budapest</dd>
    </dl>
    <p class="updated">Checked ${UPDATED_HUMAN}.</p>
  </section>
</div>`;
  return page({
    path: `/${a.slug}/`,
    title: `${a.name}: ${a.tagline.replace(/\.$/, '')} | Tall Poppy Studio`,
    ogTitle: `${a.name} — ${a.tagline.replace(/\.$/, '')}`,
    description: clip(`${a.name} is ${what(a)}. ${a.desc}`, 300),
    og: `/og/app-${a.slug}.png`,
    ogAlt: `${a.name}: ${a.tagline}`,
    current: 'section:/apps/',
    extraHead: a.appStoreId ? `<meta name="apple-itunes-app" content="app-id=${a.appStoreId}">` : '',
    ld: [ORG, appLd(a), breadcrumbs([['Home', '/'], ['Apps', '/apps/'], [a.name, `/${a.slug}/`]])],
    body,
  });
}

// ---------------------------------------------------------------- /open-source/
export function ossPage(stats) {
  const items = OSS.map((o) => {
    const s = stats[o.slug] || {};
    const nums = [
      s.downloads ? `${s.downloads.toLocaleString('en-US')} ${s.source} downloads in the last 30 days` : '',
      s.stars ? `${s.stars} GitHub star${s.stars === 1 ? '' : 's'}` : '',
      s.version ? `v${s.version}` : '',
    ].filter(Boolean).join(' · ');
    return `<article class="row2 reveal" id="${o.slug}">
  <div><h3>${esc(o.name)}</h3><p class="meta">${esc(o.platforms[0])} · ${esc(o.lang ? o.lang + ' · ' : '')}${esc(o.license)}</p></div>
  <div><p><strong>${esc(o.tagline)}</strong> ${esc(o.desc)}</p>
  ${o.install ? `<pre><code>${esc(o.install)}</code></pre>` : ''}
  <p class="small">${o.links.map(([l, u]) => `<a href="${esc(u)}">${esc(l)}</a>`).join(' · ')}${nums ? ` <span class="muted">· ${esc(nums)}</span>` : ''}</p></div>
</article>`;
  }).join('');
  const body = `<div class="wrap">
  <section class="page-hero">
    <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Open source</li></ol></nav>
    <p class="eyebrow accent">Open source</p>
    <h1>Tools for building apps with AI agents.</h1>
    <p class="lede">The studio publishes the tools it builds for its own work: MCP servers that let an AI coding agent talk to App Store Connect and App Store search data, and agent skills for App Store keywords and company valuation. All MIT licensed.</p>
  </section>
  <section class="section" style="padding-top:0"><div class="rows">${items}</div>
  ${Object.values(stats).some((s) => s.downloads || s.stars) ? `<p class="updated" style="margin-top:1.25rem">Download and star counts fetched ${UPDATED_HUMAN} from npm, PyPI Stats and GitHub.</p>` : ''}</section>
</div>`;
  return page({
    path: '/open-source/', current: '/open-source/',
    title: 'Open source: App Store Connect MCP, keyword MCP, agent skills | Tall Poppy Studio',
    description: 'Open-source tools from Tall Poppy Studio: appstoreconnect-mcp (npm), kranked-mcp (PyPI), the aso-cross-localization Claude Code skill and meritvalue-skills. MIT licensed.',
    og: '/og/open-source.png',
    ld: [ORG, breadcrumbs([['Home', '/'], ['Open source', '/open-source/']]), ...OSS.map((o) => ({
      '@type': 'SoftwareSourceCode', name: o.name, description: `${o.tagline} ${o.desc}`,
      codeRepository: (o.links.find(([l]) => l === 'GitHub') || [])[1], license: 'https://opensource.org/licenses/MIT',
      programmingLanguage: o.lang, author: { '@id': `${SITE}/about/#akos` }, publisher: { '@id': `${SITE}/#org` },
    }))],
    body,
  });
}

// ---------------------------------------------------------------- /now/
export const NOW = [
  ['TanPálya', 'The app for learner drivers in Hungary is live on the App Store and Google Play, with every official exam route in 50 cities. Next: a version for driving schools.'],
  ['Websites for Hungarian businesses', 'The studio now builds websites too. The first, for Csillag Autósiskola in Szeged, is live; more are in progress.'],
  ['Kumano', 'kumano.app is now a free planner for walking the Kumano Kodo, in English, Japanese and Chinese.'],
  ['Kufu', 'A quality pass on the workout app: clearer journeys and screens, no new features.'],
  ['NoteHunter, WikiCatch and WikiHunt', 'Growth work: App Store keywords, localisation and search ads.'],
];
export function nowPage() {
  const body = `<div class="wrap narrow">
  <section class="page-hero">
    <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Now</li></ol></nav>
    <p class="eyebrow accent">Now</p>
    <h1>What I’m working on now.</h1>
    <p class="lede">A short, dated note on the studio’s current focus, in the spirit of <a href="https://nownownow.com/about">nownownow.com</a>.</p>
    <p class="updated" style="margin-top:1rem">Updated <time datetime="${UPDATED}">${UPDATED_HUMAN}</time> in Budapest.</p>
  </section>
  ${rowsHtml(NOW.map(([t, b]) => [t, '', b]))}
</div>`;
  return page({
    path: '/now/', current: '/now/',
    title: `Now: what Tall Poppy Studio is working on (${UPDATED_HUMAN})`,
    description: 'What Akos Komuves and Tall Poppy Studio are working on right now: TanPálya, websites for Hungarian businesses, Kumano, a quality pass on Kufu and growth work on NoteHunter, WikiCatch and WikiHunt.',
    og: '/og/now.png',
    ld: [ORG, breadcrumbs([['Home', '/'], ['Now', '/now/']])],
    body,
  });
}

// ---------------------------------------------------------------- /press/
export function pressPage() {
  const icons = APPS.filter((a) => a.status !== 'archived').map((a) =>
    `<li><a class="row" href="/img/apps/${a.slug}.webp" download>${iconImg(a, 40)}<span><span class="t">${esc(a.name)}</span><br><span class="d">App icon, 256 × 256 WebP</span></span></a></li>`).join('');
  const body = `<div class="wrap narrow">
  <section class="page-hero">
    <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Press</li></ol></nav>
    <p class="eyebrow accent">Press kit</p>
    <h1>Tall Poppy Studio press kit.</h1>
    <p class="lede">Boilerplate, the mark and app icons. For anything else, including screenshots at full size, write to <a href="mailto:${EMAIL}?subject=Press">${EMAIL}</a>.</p>
  </section>
  <section class="prose">
    <h2>Boilerplate</h2>
    <p><strong>Short:</strong> Tall Poppy Studio is an independent software studio in Budapest, run by Akos Komuves. It makes native apps and AI tooling.</p>
    <p><strong>Long:</strong> Tall Poppy Studio is the independent software studio of Akos Komuves, a software engineer in Budapest, Hungary, with about ten years of shipping production software at companies including Tier, ABC News, Queensland Police Service and Liven. The studio publishes its own apps, among them WikiCatch, WikiHunt, NoteHunter, MeritValue, Kufu and Rubin, open-source MCP servers for App Store work, and builds software for clients.</p>
    <h2>Facts</h2>
    <dl class="facts">
      <dt>Name</dt><dd>Tall Poppy Studio (always three words, capitalised)</dd>
      <dt>Founder</dt><dd>Akos Komuves</dd>
      <dt>Based in</dt><dd>Budapest, Hungary</dd>
      <dt>Website</dt><dd><a href="/">tallpoppystudio.com</a></dd>
      <dt>Contact</dt><dd><a href="mailto:${EMAIL}">${EMAIL}</a></dd>
    </dl>
    <h2>The mark</h2>
    <p>The studio wordmark &ldquo;Tall Poppy <em style="color:var(--poppy)">Studio</em>&rdquo; set in Fraunces, with &ldquo;Studio&rdquo; in poppy vermilion <code>#E5452B</code> on warm paper <code>#FBF6EE</code>. The square app-icon version is a single &ldquo;T&rdquo; on the same poppy background.</p>
    <div style="display:flex;gap:2rem;align-items:center;margin:1.25rem 0 1rem">
      <img src="/press/tall-poppy-mark.svg" alt="Tall Poppy Studio wordmark" width="280" height="40">
      <img src="/favicon.svg" alt="The square app-icon mark" width="56" height="56">
    </div>
    <p><a href="/press/tall-poppy-mark.svg" download>Download the wordmark (SVG)</a> · <a href="/favicon.svg" download>Download the square mark (SVG)</a> · <a href="/og/home.png">Share card (PNG, 1200 × 630)</a></p>
    <h2>App icons</h2>
  </section>
  <ul class="list">${icons}</ul>
</div>`;
  return page({
    path: '/press/',
    title: 'Press kit | Tall Poppy Studio',
    description: 'Press kit for Tall Poppy Studio: short and long boilerplate, studio facts, the wordmark as SVG and the app icons.',
    og: '/og/press.png',
    ld: [ORG, breadcrumbs([['Home', '/'], ['Press', '/press/']])],
    body,
  });
}

// ---------------------------------------------------------------- 404
export function notFoundPage() {
  const body = `<div class="wrap narrow">
  <section class="page-hero">
    <p class="eyebrow accent">404</p>
    <h1>This page isn’t here.</h1>
    <p class="lede">The link may be old or mistyped. Most things on this site live in one of these places:</p>
    <div class="btns" style="margin-top:1.75rem"><a class="btn btn-primary" href="/apps/">All apps <span class="arr" aria-hidden="true">→</span></a><a class="btn btn-ghost" href="/apps/#support">App support</a><a class="btn btn-ghost" href="/">Home</a></div>
    <p class="muted" style="margin-top:2rem">Looking for a privacy policy? Each app’s page links to it. Still stuck? <a href="mailto:${EMAIL}">${EMAIL}</a></p>
  </section>
</div>`;
  return page({
    path: '/404.html', noindex: true,
    title: 'Page not found | Tall Poppy Studio',
    description: 'This page does not exist on tallpoppystudio.com.',
    body,
  });
}

// ---------------------------------------------------------------- llms.txt
export function llmsTxt(posts = []) {
  const line = (a) => `- [${a.name}](${abs(hubHref(a))}): ${what(a)}. ${STATUS[a.status]}; ${a.platforms.join(', ')}.${/^https?:/.test(a.url) && a.hub !== 'none' ? ` Website: ${a.url}.` : ''}${a.appStoreId ? ` App Store: https://apps.apple.com/app/id${a.appStoreId}.` : ''}`;
  return `# Tall Poppy Studio

> Tall Poppy Studio is an independent software studio in Budapest, Hungary, run by Akos Komuves. It makes native iOS and Mac apps, web products and open-source AI developer tools, and builds software and websites for clients. The main studio pages are also in Hungarian under /hu/.

Contact: ${EMAIL}. Website: ${SITE}/. Last updated: ${UPDATED}.

## Key pages

- [Apps](${SITE}/apps/): every app, with status and platforms
- [Client work](${SITE}/work/): services, current client work (Spiff, a sales-incentive platform) and previous teams (Tier, ABC News, Queensland Police Service, Liven)
- [Websites](${SITE}/websites/): website design and development for businesses and apps; fixed quote after a free call (Hungarian: ${SITE}/hu/weboldal-keszites/)
- [Contact](${SITE}/contact/): contact and legal details (Hungarian impresszum: ${SITE}/hu/kapcsolat/#impresszum)
- [Open source](${SITE}/open-source/): MCP servers and agent skills
- [About](${SITE}/about/): Akos Komuves and the studio
- [Now](${SITE}/now/): current focus, dated
- [Press kit](${SITE}/press/): boilerplate, mark, icons
- [Writing](${SITE}/writing/): notes on building and growing apps with AI agents
- [Magyarul](${SITE}/hu/): the studio in Hungarian (apps, client work, website building, about, contact)

## Apps

${APPS.filter((a) => a.status !== 'archived').map(line).join('\n')}

## Open source

${OSS.map((o) => `- [${o.name}](${o.links[o.links.length - 1][1]}): ${o.tagline} ${o.license}.${o.install ? ` Install: \`${o.install}\`.` : ''}`).join('\n')}

${posts.length ? `## Writing\n\n${posts.map((p) => `- [${p.title}](${SITE}/writing/${p.slug}/) (${p.date}): ${p.lede}`).join('\n')}\n\n` : ''}## Support

Each app's page on this site links to its support and privacy pages. All support email goes to ${EMAIL} and is answered by Akos.

## Optional

- [Earlier apps](${SITE}/apps/#g-earlier): ${APPS.filter((a) => a.status === 'archived').map((a) => a.name).join(', ')} (no longer in active development)
`;
}

export function robotsTxt() {
  const bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'CCBot'];
  return `# Search engines and AI assistants are welcome to read and cite this site.
# Pages that should stay out of results carry a noindex meta tag instead of a
# Disallow, so crawlers can read it.
User-agent: *
Allow: /

${bots.map((b) => `User-agent: ${b}`).join('\n')}
Allow: /

Sitemap: ${SITE}/sitemap.xml
`;
}

// ---------------------------------------------------------------- /badge/
// The footer badge product sites copy: "A Tall Poppy Studio app".
// Text-only; inherits the product site's text colour.
export const badgeSnippet = (slug = 'APP-SLUG') => `<a href="https://tallpoppystudio.com/apps/?ref=${slug}" class="tp-badge" style="display:inline-flex;align-items:center;font-size:13px;line-height:1.2;color:inherit;text-decoration:none">
  <span>A Tall Poppy Studio app</span>
</a>`;

export function badgeSvg(dark = false) {
  const ink = dark ? '#F2EBE0' : '#1C1814', bg = dark ? '#17130F' : '#FBF6EE', line = dark ? 'rgba(242,235,224,0.22)' : 'rgba(28,24,20,0.18)';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="196" height="32" viewBox="0 0 196 32" role="img" aria-label="A Tall Poppy Studio app">
  <rect x="0.5" y="0.5" width="195" height="31" rx="15.5" fill="${bg}" stroke="${line}"/>
  <text x="98" y="20.5" text-anchor="middle" fill="${ink}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Helvetica, Arial, sans-serif" font-size="12.5" font-weight="500">A Tall Poppy Studio app</text>
</svg>
`;
}

export function badgePage() {
  const slugs = APPS.filter((a) => a.status !== 'archived').map((a) => a.slug);
  const body = `<div class="wrap narrow">
  <section class="page-hero">
    <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Badge</li></ol></nav>
    <p class="eyebrow accent">Studio badge</p>
    <h1>&ldquo;A Tall Poppy Studio app&rdquo;</h1>
    <p class="lede">A small badge for the footer of every Tall Poppy product site. It links back to the apps page with a <code>?ref=</code> tag, so the studio can see which site sent a visitor, and the apps page greets them by name.</p>
  </section>
  <section class="prose">
    <h2>Preview</h2>
    <div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;margin:1rem 0 1.5rem">
      <div style="padding:1rem 1.25rem;border-radius:12px;background:#FFFFFF;color:#1C1814;border:1px solid var(--line)">${badgeSnippet('wikicatch')}</div>
      <div style="padding:1rem 1.25rem;border-radius:12px;background:#0B1220;color:#E6EDF7">${badgeSnippet('wikicatch')}</div>
      <div style="padding:1rem 1.25rem;border-radius:12px;background:#F4EFE3;color:#3A2E1F">${badgeSnippet('wikicatch')}</div>
    </div>
    <p>The text takes the colour of the surrounding footer text, so the badge sits in each product’s own palette.</p>
    <h2>HTML snippet</h2>
    <p>Paste it at the end of the footer, after Support · Privacy · Terms. Replace <code>APP-SLUG</code> with the app’s slug.</p>
    <pre><code>${esc(badgeSnippet())}</code></pre>
    <p>Slugs: ${slugs.map((s) => `<code>${s}</code>`).join(' ')}</p>
    <h2>Image version</h2>
    <p>Where HTML can’t be pasted (README files, docs), use the SVG image:</p>
    <div style="display:flex;gap:1rem;flex-wrap:wrap;margin:1rem 0"><img src="/badge/badge.svg" alt="A Tall Poppy Studio app" width="196" height="32"><img src="/badge/badge-dark.svg" alt="A Tall Poppy Studio app, dark" width="196" height="32"></div>
    <pre><code>${esc('<a href="https://tallpoppystudio.com/apps/?ref=APP-SLUG"><img src="https://tallpoppystudio.com/badge/badge.svg" alt="A Tall Poppy Studio app" width="196" height="32"></a>')}</code></pre>
    <p>Markdown: <code>${esc('[![A Tall Poppy Studio app](https://tallpoppystudio.com/badge/badge.svg)](https://tallpoppystudio.com/apps/?ref=APP-SLUG)')}</code></p>
  </section>
</div>`;
  return page({
    path: '/badge/',
    title: 'The “A Tall Poppy Studio app” badge | Tall Poppy Studio',
    description: 'Copy-paste footer badge for Tall Poppy Studio product sites, as HTML with inline SVG or as an SVG image, linking to the studio apps page with a ref tag.',
    og: '/og/badge.png',
    ld: [ORG, breadcrumbs([['Home', '/'], ['Badge', '/badge/']])],
    body,
  });
}

