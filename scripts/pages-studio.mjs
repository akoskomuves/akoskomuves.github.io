// The studio pages that exist in English and Hungarian: /apps/, /work/,
// /websites/, /about/, /contact/ and their /hu/ twins. Each function takes a
// language; copy for both sits side by side so the two versions stay in step.
// Hungarian: tegezés, sentence-case headings, „…” quotes, spaced en dashes.

import { APPS, OSS, GROUPS, SITE, EMAIL, LEGAL } from './data.mjs';
import { page, esc, abs, ORG, PERSON, breadcrumbs, crumbs, owner } from './layout.mjs';
import { site, t } from './site.mjs';
import { GROUPS_HU } from './content-hu.mjs';
import { appCard, ossCard, iconImg, hubHref } from './pages.mjs';

const L = (lang, en, hu) => (lang === 'hu' ? hu : en);
const P = (key, lang) => site.path(key, lang);
const mail = (subject) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;
const home = (lang) => [t(lang, 'home'), P('home', lang)];

export const rowsHtml = (rows) => `<div class="rows">${rows.map(([title, meta, body, scope]) => `<div class="row2 reveal"><div><h3>${esc(title)}</h3>${meta ? `<p class="meta">${esc(meta)}</p>` : ''}</div><div><p>${body}</p>${scope ? `<p class="scope">${esc(scope)}</p>` : ''}</div></div>`).join('')}</div>`;

// ---------------------------------------------------------------- shared copy
// Rows are [title, meta, body HTML, scope]. Body is trusted HTML written here.
export const PILLARS = {
  en: [
    ['Mobile apps', 'Native iOS and Android, from architecture to store release. Subscriptions, offline data, maps, health and connected hardware. Analytics and growth after launch.'],
    ['Web platforms', 'Dashboards, admin tools and the backends behind them. Postgres, authentication and roles, data pipelines, reporting.'],
    ['Websites', 'Fast, search-ready websites for businesses and products: custom design, bilingual if you need it, and no cookie banner because nothing tracks your visitors. <a href="/websites/">How it works</a>.'],
    ['AI systems', 'Model integration inside real products: document extraction, agent tooling, MCP servers, and the review and planning layer around coding agents. Published open source on npm and GitHub.'],
  ],
  hu: [
    ['Mobilappok', 'Natív iOS és Android, az architektúrától az áruházi megjelenésig. Előfizetések, offline adatok, térképek, egészségadatok és csatlakoztatott eszközök. Analitika és növekedés az indulás után.'],
    ['Webplatformok', 'Irányítópultok, admin felületek és a mögöttük futó backendek. Postgres, hitelesítés és jogosultságok, adatfolyamok, riportok.'],
    ['Weboldalak', 'Gyors, keresőkre felkészített weboldalak vállalkozásoknak és termékeknek: egyedi design, igény szerint két nyelven, és sütisáv nélkül, mert semmi sem követi a látogatóidat. <a href="/hu/weboldal-keszites/">Így dolgozom</a>.'],
    ['AI-rendszerek', 'Modellek beépítése valódi termékekbe: dokumentumfeldolgozás, ügynökeszközök, MCP-szerverek, és a kódolóügynökök körüli tervezési és ellenőrzési réteg. Nyílt forráskóddal az npm-en és a GitHubon.'],
  ],
};

// Client work, newest first. url (optional) links the live result.
export const CLIENT_CASES = {
  en: [
    { title: 'Csillag Autósiskola', meta: 'Website · driving school in Szeged', url: 'https://www.csillagautosiskola.hu', body: 'A new website for a driving school in Szeged and Hódmezővásárhely: a page for every licence category, online enrolment, a choice of instructor and an itemised price calculator.', scope: 'Website · Design · Copy · Online enrolment · Price calculator' },
    { title: 'Spiff', meta: 'Sales-incentive platform', body: 'A sales-incentive platform, built end to end: a mobile app that reads invoices with on-device capture and AI extraction to credit reward points, the backend that runs the points, catalogue and redemption logic, and a web dashboard the client uses to run campaigns and watch performance.', scope: 'Android · iOS · Backend · Web dashboard · AI document extraction' },
  ],
  hu: [
    { title: 'Csillag Autósiskola', meta: 'Weboldal · autósiskola, Szeged', url: 'https://www.csillagautosiskola.hu', body: 'Új weboldal egy szegedi és hódmezővásárhelyi autósiskolának: minden jogosítványkategória saját oldallal, online beiratkozás, választható oktató és tételes árkalkulátor.', scope: 'Weboldal · Design · Szöveg · Online beiratkozás · Árkalkulátor' },
    { title: 'Spiff', meta: 'Értékesítésösztönző platform', body: 'Értékesítésösztönző platform, a teljes megoldás egy kézben: mobilapp, amely az eszközön rögzíti és AI-jal dolgozza fel a számlákat, és jóváírja a pontokat; a backend, amely a pontokat, a katalógust és a beváltást kezeli; és a webes irányítópult, ahol az ügyfél kampányokat futtat és követi az eredményeket.', scope: 'Android · iOS · Backend · Webes irányítópult · AI dokumentumfeldolgozás' },
  ],
};

export const PREVIOUSLY = {
  en: [
    ['Tier', 'Rider app', 'The first iOS app, built from zero and carried from pre-launch to millions of users as the mobility startup became European market leader. Real-time vehicle location and availability over MapKit, and expansion features across more than ten markets under hyper-growth.'],
    ['ABC News', 'Australia’s most-read news app', 'Modernised the app that serves millions of daily readers, delivered with the agency Bilue. A server-driven content layout system let the editorial desk reconfigure the app without shipping a release.'],
    ['Queensland Police Service', 'Officer field app', 'A mission-critical iPad app used daily on the street for infringement recording and person and vehicle searches, delivered with the agency Concentrix Catalyst. High-security and regulated: strict testing, code review and audit standards.'],
    ['Liven', 'Consumer app & merchant POS', 'The whole mobile surface of a hospitality fintech: the consumer app for discovery, deals and payments, plus the merchant iPad point of sale. Backend integration end to end, with offline resilience.'],
  ],
  hu: [
    ['Tier', 'Utasapp', 'Az első iOS-app, a nulláról felépítve, az indulás előttől több millió felhasználóig, miközben a mikromobilitási startup Európa piacvezetőjévé nőtt. Valós idejű járműhelyzet és -elérhetőség MapKiten, és a terjeszkedést kiszolgáló funkciók több mint tíz piacon, gyors növekedés mellett.'],
    ['ABC News', 'Ausztrália legolvasottabb hírappja', 'A naponta milliók által olvasott app modernizálása a Bilue ügynökséggel. Egy szerveroldalról vezérelt tartalomelrendezési rendszerrel a szerkesztőség új appverzió nélkül alakíthatja át a felületet.'],
    ['Queensland Police Service', 'Rendőri terepapp', 'Kritikus fontosságú iPad-app, amelyet nap mint nap használnak az utcán szabálysértések rögzítésére, személy- és járműkeresésre, a Concentrix Catalyst ügynökséggel. Magas biztonsági és szabályozási elvárások: szigorú tesztelés, kódellenőrzés és auditálás.'],
    ['Liven', 'Fogyasztói app és kereskedői kassza', 'Egy vendéglátós fintech teljes mobilfelülete: a fogyasztói app felfedezéshez, ajánlatokhoz és fizetéshez, valamint a kereskedői iPad-kassza. Teljes backend-integráció, offline működéssel.'],
  ],
};

// Product sites the studio built and runs: references for the website offer.
const SITES = [
  ['csillagautosiskola.hu', 'https://www.csillagautosiskola.hu', { en: 'Client site for a driving school: licence pages, online enrolment and a price calculator', hu: 'Ügyféloldal egy autósiskolának: kategóriaoldalak, online beiratkozás és árkalkulátor' }],
  ['tanpalya.com', 'https://tanpalya.com', { en: 'Hungarian app site for learner drivers and instructors', hu: 'Magyar appoldal tanulóvezetőknek és oktatóknak' }],
  ['kumano.app', 'https://kumano.app', { en: 'A trail planner in English, Japanese and Chinese', hu: 'Túratervező angolul, japánul és kínaiul' }],
  ['wikicatch.app', 'https://wikicatch.app', { en: 'Fishing spot pages for thousands of waters, generated from data', hu: 'Horgászhely-oldalak több ezer vízhez, adatokból generálva' }],
  ['wikihunt.app', 'https://wikihunt.app', { en: 'State and hunting unit pages with maps and seasons', hu: 'Állami és vadászterületi oldalak térképpel és idényekkel' }],
  ['meritvalue.com', 'https://www.meritvalue.com', { en: 'Valuations for 6,000+ companies, rebuilt nightly', hu: 'Több mint 6000 cég értékelése, minden éjjel frissítve' }],
  ['kufuapp.com', 'https://kufuapp.com', { en: 'App site with training plans and a quiz', hu: 'Appoldal edzéstervekkel és kvízzel' }],
  ['kotone.co', 'https://kotone.co', { en: 'A listening site with hand-written liner notes', hu: 'Zenehallgató oldal kézzel írt ismertetőkkel' }],
  ['shrdapp.com', 'https://www.shrdapp.com', { en: 'Bilingual app site, Hungarian and English', hu: 'Kétnyelvű appoldal, magyarul és angolul' }],
];

// ---------------------------------------------------------------- /apps/
export function appsPage(lang = 'en') {
  const hu = lang === 'hu';
  const G = (g) => (hu ? GROUPS_HU[g.id] : g);
  const groups = GROUPS.map((g) => {
    const items = APPS.filter((a) => a.group === g.id && a.status !== 'archived').map((a) => appCard(a, 'studio-apps', lang))
      .concat(g.id === 'dev' ? OSS.map((o) => ossCard(o, lang)) : []);
    return `<section class="group" data-group="${g.id}" aria-labelledby="g-${g.id}">
  <h2 id="g-${g.id}" class="h3" style="font-size:1.5rem">${esc(G(g).name)}</h2>
  <p class="muted">${esc(G(g).blurb)}</p>
  <div class="grid">${items.join('\n')}</div>
</section>`;
  }).join('\n');
  const archived = APPS.filter((a) => a.status === 'archived');
  const live = APPS.filter((a) => a.status !== 'archived');
  const supportId = hu ? 'tamogatas' : 'support';
  const supportList = live.map((a) =>
    `<li><a class="row" href="${esc(a.support || (a.hub === 'none' ? `mailto:${EMAIL}` : `/${a.slug}/#support`))}"${a.support?.startsWith('/') || a.hub !== 'none' ? (hu ? ' hreflang="en"' : '') : ''}>${iconImg(a, 40)}<span><span class="t">${esc(a.name)}</span><br><span class="d">${a.support ? L(lang, 'Support page', 'Támogatási oldal') : L(lang, 'Support details on the app’s page', 'Elérhetőség az app oldalán')}</span></span></a></li>`).join('');
  const filters = hu
    ? [['all', 'Mind'], ['iphone', 'iPhone és Watch'], ['mac', 'Mac'], ['web', 'Web'], ['android', 'Android'], ['mcp', 'MCP és nyílt forráskód'], ['beta', 'Béta']]
    : [['all', 'All'], ['iphone', 'iPhone & Watch'], ['mac', 'Mac'], ['web', 'Web'], ['android', 'Android'], ['mcp', 'MCP & open source'], ['beta', 'In beta']];
  const body = `<div class="wrap">
  <section class="page-hero">
    ${crumbs(lang, [home(lang), [t(lang, 'nav.apps')]])}
    <p class="eyebrow accent">${esc(t(lang, 'nav.apps'))}</p>
    <h1>${L(lang, 'Every app from the studio.', 'A stúdió összes appja.')}</h1>
    <p class="lede">${hu
      ? `A Tall Poppy Studio ${live.length} appot és ${OSS.length} nyílt forráskódú fejlesztői eszközt készít: térképeket horgászoknak és vadászoknak, zenei képzést, részvényértékelést, edzésnaplót, fotó- és kameraappokat, és eszközöket AI-jal készülő appokhoz. Mindet ${esc(owner(lang))} fejleszti Budapesten. Az appok saját oldalai angol nyelvűek.`
      : `Tall Poppy Studio makes ${live.length} apps and ${OSS.length} open-source developer tools: maps for anglers and hunters, music training, stock valuation, workouts, photo and camera apps, and tools for building apps with AI. All are made by Akos Komuves in Budapest.`}</p>
  </section>
  <div class="filters" role="group" aria-label="${L(lang, 'Filter apps', 'Appok szűrése')}">${filters.map(([id, l], i) => `<button type="button" data-filter="${id}" aria-pressed="${i === 0}">${l}</button>`).join('')}</div>
  <p class="small muted" id="filter-count" aria-live="polite" style="margin:-1rem 0 2rem"></p>
  ${groups}
  <section class="group" aria-labelledby="g-earlier" data-group="earlier">
    <h2 id="g-earlier" class="h3" style="font-size:1.5rem">${L(lang, 'Earlier', 'Korábbiak')}</h2>
    <p class="muted">${L(lang, 'No longer in active development.', 'Már nem fejlesztjük aktívan.')}</p>
    <div class="grid">${archived.map((a) => appCard(a, 'studio-apps', lang)).join('\n')}</div>
  </section>
  <section class="section" id="${supportId}" aria-labelledby="support-h">
    <h2 id="support-h">${L(lang, 'Need help with an app?', 'Segítség kell egy apphoz?')}</h2>
    <p class="muted" style="margin:.5rem 0 1.5rem">${hu
      ? `Válaszd ki itt. Minden appot az támogat, aki készítette: <a href="mailto:${EMAIL}">${EMAIL}</a>. Magyarul is írhatsz.`
      : `Pick it here. Every app is supported by the person who made it: <a href="mailto:${EMAIL}">${EMAIL}</a>.`}</p>
    <ul class="list">${supportList}</ul>
  </section>
</div>`;
  const shown = hu ? 'látható' : 'shown';
  const js = `<script>
(function(){
  var cards=[].slice.call(document.querySelectorAll('.card[data-slug]'));
  var groups=[].slice.call(document.querySelectorAll('.group'));
  var btns=[].slice.call(document.querySelectorAll('[data-filter]'));
  var count=document.getElementById('filter-count');
  function apply(f){
    btns.forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-filter')===f))});
    var n=0;
    cards.forEach(function(c){
      var ok=f==='all'||(f==='beta'?c.getAttribute('data-status')==='beta':(' '+c.getAttribute('data-platforms')+' ').indexOf(' '+f+' ')>-1);
      c.hidden=!ok; if(ok)n++;
    });
    groups.forEach(function(g){g.hidden=!g.querySelector('.card:not([hidden])')});
    count.textContent=f==='all'?'':n+' ${shown}';
  }
  btns.forEach(function(b){b.addEventListener('click',function(){
    var f=b.getAttribute('data-filter');apply(f);
    try{var u=new URL(location.href);if(f==='all')u.searchParams.delete('platform');else u.searchParams.set('platform',f);history.replaceState(null,'',u)}catch(e){}
  })});
  var q;try{q=new URLSearchParams(location.search)}catch(e){q=null}
  if(q&&q.get('platform')&&document.querySelector('[data-filter="'+q.get('platform').replace(/[^a-z]/g,'')+'"]'))apply(q.get('platform').replace(/[^a-z]/g,''));
})();
</script>`;
  return page({
    path: P('apps', lang), lang, key: 'apps', current: P('apps', lang),
    title: L(lang, 'Apps by Tall Poppy Studio: iPhone, Mac, web and MCP', 'A Tall Poppy Studio appjai: iPhone, Mac, web és MCP'),
    description: hu
      ? `A Tall Poppy Studio mind a ${live.length} appja és ${OSS.length} nyílt forráskódú eszköze, állapottal és platformokkal: WikiCatch, WikiHunt, NoteHunter, MeritValue, Kufu, Rubin és a többi.`
      : `All ${live.length} apps and ${OSS.length} open-source tools from Tall Poppy Studio, with status and platforms: WikiCatch, WikiHunt, NoteHunter, MeritValue, Kufu, Rubin and more.`,
    og: hu ? '/og/hu-apps.png' : '/og/apps.png',
    ld: [ORG, breadcrumbs([home(lang), [t(lang, 'nav.apps'), P('apps', lang)]]), {
      '@type': 'ItemList',
      name: L(lang, 'Apps by Tall Poppy Studio', 'A Tall Poppy Studio appjai'),
      itemListElement: live.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(hubHref(a)), name: a.name })),
    }],
    body,
    extraBody: js,
  });
}

// ---------------------------------------------------------------- /work/
export function workPage(lang = 'en') {
  const hu = lang === 'hu';
  const cases = CLIENT_CASES[lang].map((c) => [c.title, c.meta, esc(c.body) + (c.url ? ` <a href="${c.url}">${esc(c.url.replace(/^https:\/\/(www\.)?/, ''))} <span aria-hidden="true">→</span></a>` : ''), c.scope]);
  const enquiry = mail(L(lang, 'Project enquiry', 'Projektmegkeresés'));
  const body = `<div class="wrap">
  <section class="page-hero">
    ${crumbs(lang, [home(lang), [t(lang, 'nav.work')]])}
    <p class="eyebrow accent">${L(lang, 'Client work', 'Ügyfélmunkák')}</p>
    <h1>${L(lang, 'Software for teams, built end to end.', 'Szoftver csapatoknak, elejétől a végéig.')}</h1>
    <p class="lede">${hu
      ? 'A Tall Poppy Studio kevés ügyfélprojektet vállal: natív mobilappokat, a mögöttük futó webplatformokat, weboldalakat és éles környezetben is megbízható AI-funkciókat. A stúdió saját appjai mutatják meg, hogyan dolgozik.'
      : 'Tall Poppy Studio takes on a small number of client projects: native mobile apps, the web platforms behind them, websites, and AI features that have to work in production. The studio’s own apps are the proof of how it builds.'}</p>
    <div class="btns" style="margin-top:1.75rem"><a class="btn btn-primary" href="${enquiry}">${L(lang, 'Work with me', 'Dolgozzunk együtt')} <span class="arr" aria-hidden="true">→</span></a><a class="btn btn-ghost" href="${P('apps', lang)}">${L(lang, 'See the apps', 'Nézd meg az appokat')}</a></div>
  </section>
  <section class="section" aria-labelledby="h-what">
    <div class="section-head"><h2 id="h-what">${L(lang, 'What the studio does', 'Mivel foglalkozik a stúdió')}</h2></div>
    ${rowsHtml(PILLARS[lang].map(([title, b], i) => [title, String(i + 1).padStart(2, '0'), b]))}
  </section>
  <section class="section" aria-labelledby="h-now">
    <div class="section-head"><h2 id="h-now">${L(lang, 'Recent client work', 'Friss ügyfélmunkák')}</h2></div>
    ${rowsHtml(cases)}
  </section>
  <section class="section" aria-labelledby="h-prev">
    <div class="section-head"><h2 id="h-prev">${L(lang, 'Previously', 'Korábban')}</h2></div>
    <p class="muted" style="margin:-1rem 0 1.5rem">${L(lang, 'Akos shipped with these teams before the studio.', 'A stúdió előtt ezekkel a csapatokkal dolgoztam.')}</p>
    ${rowsHtml(PREVIOUSLY[lang].map(([a, b, x]) => [a, b, esc(x)]))}
  </section>
  <section class="section" aria-labelledby="h-contact">
    <h2 id="h-contact">${L(lang, 'Start a project', 'Indítsunk projektet')}</h2>
    <p class="lede" style="margin-top:.75rem">${hu
      ? `Írj a <a href="${enquiry}">${EMAIL}</a> címre, hogy mit szeretnél építeni és mikorra. Személyesen én válaszolok.`
      : `Write to <a href="${enquiry}">${EMAIL}</a> with what you want to build and by when. You will hear back from Akos himself.`}</p>
  </section>
</div>`;
  return page({
    path: P('work', lang), lang, key: 'work', current: P('work', lang),
    title: L(lang, 'Client work: mobile apps, web platforms, websites, AI | Tall Poppy Studio', 'Ügyfélmunkák: mobilappok, webplatformok, weboldalak, AI | Tall Poppy Studio'),
    description: hu
      ? 'A Tall Poppy Studio natív mobilappokat, webplatformokat, weboldalakat és éles AI-funkciókat készít csapatoknak. Jelenleg: a Csillag Autósiskola weboldala és a Spiff értékesítésösztönző platform. Korábban: Tier, ABC News, Queensland Police Service, Liven.'
      : 'Tall Poppy Studio builds native mobile apps, web platforms, websites and production AI features for teams. Current work: the Csillag Autósiskola website and Spiff, a sales-incentive platform. Previously: Tier, ABC News, Queensland Police Service, Liven.',
    og: hu ? '/og/hu-work.png' : '/og/work.png',
    ld: [ORG, PERSON, breadcrumbs([home(lang), [t(lang, 'nav.work'), P('work', lang)]])],
    body,
  });
}

// ---------------------------------------------------------------- /websites/
const OFFER = {
  en: {
    title: 'Websites for businesses and products | Tall Poppy Studio',
    description: 'Tall Poppy Studio builds fast, search-ready websites for businesses and apps in Budapest and remotely: custom design, bilingual Hungarian and English, no cookie banner, a fixed quote after a free call.',
    eyebrow: 'Websites',
    h1: 'Websites that load fast, rank, and need no cookie banner.',
    lede: 'I build websites with the same care as the studio’s apps: quick on a phone, clear to Google and to AI search, and free of trackers, so there is no cookie banner to click away. You get a fixed quote after a free call, and the domain and hosting stay in your name.',
    cta: 'Ask for a quote', cta2: 'See sites I built',
    includedH: 'What every site includes',
    included: [
      ['Custom design', 'Made for your business, not a theme with your logo dropped in.'],
      ['Built for phones first', 'Most visitors arrive on a phone, so that is where it is designed and tested, and it loads fast on a weak connection.'],
      ['Search basics done properly', 'Titles, descriptions, structured data, a sitemap, share images and Search Console set up, so Google knows what each page is.'],
      ['Ready for AI search', 'Plain, answer-first copy and an llms.txt file, so ChatGPT, Claude and Perplexity can describe you correctly.'],
      ['Legal basics', 'Impresszum, a privacy notice draft and cookie-free analytics, so no consent banner is needed.'],
      ['Two languages if you need them', 'Hungarian and English versions linked the way search engines expect.'],
      ['Yours to keep', 'Domain and hosting in your name, and you get the source code.'],
    ],
    kindsH: 'What I build',
    kinds: [
      ['Business website', 'A few clear pages that say what you do, show your work and make it easy to get in touch.'],
      ['Landing page', 'One page for an app, a product or a campaign, built to turn visits into downloads or enquiries.'],
      ['Content and data sites', 'Larger sites generated from data, like the thousands of spot and unit pages on WikiCatch and WikiHunt.'],
      ['Web platforms', 'When the site needs logins, payments or a dashboard, it becomes a <a href="/work/">platform project</a>.'],
    ],
    stepsH: 'How it works',
    steps: [
      ['Free call', '30 minutes about what you need, who the site is for and by when.'],
      ['Fixed quote', 'An itemised price and a date, in writing. No hourly surprises.'],
      ['Design and copy', 'Page structure and design first, with the copy written or edited with you.'],
      ['Build', 'Fast, accessible pages, set up for search and sharing.'],
      ['Launch', 'Testing on real phones, the domain connected, Search Console and analytics set up.'],
      ['Care, if you want it', 'Updates and small changes afterwards, on request or monthly.'],
    ],
    sitesH: 'Sites I built and run',
    faqH: 'Questions',
    faq: [
      ['How much does a website cost?', 'Every site is different, so after the first call you get a fixed, itemised quote. The price does not change unless the scope does.'],
      ['How long does it take?', 'A business site usually takes two to four weeks, depending on how much text and how many photos are ready.'],
      ['Who owns the site?', 'You do. The domain and hosting are registered in your name, and you get the source code.'],
      ['Do I need a cookie banner?', 'Not if nothing on the site tracks visitors. I use cookie-free analytics and avoid third-party embeds by default, so most sites need no banner. If you want ad pixels or embedded maps, a consent banner comes with them.'],
      ['Can I edit the site myself?', 'Small text changes are part of the monthly care. If you want to edit often yourself, we pick a setup that makes that easy.'],
      ['Do you build webshops?', 'Yes, on a separate quote, with Hungarian payment and invoicing integrations where you need them.'],
    ],
    endH: 'Tell me about your site',
    end: `Write to <a href="${mail('Website enquiry')}">${EMAIL}</a>: what the business does, what the site should achieve, and any sites you like. I usually reply within one working day.`,
  },
  hu: {
    title: 'Weboldalkészítés vállalkozásoknak és appoknak | Tall Poppy Studio',
    description: 'Gyors, keresőkre felkészített weboldalak vállalkozásoknak és appoknak Budapesten és távolról: egyedi design, magyar és angol nyelven, sütisáv nélkül, fix árajánlattal egy ingyenes beszélgetés után.',
    eyebrow: 'Weboldalkészítés',
    h1: 'Weboldal, ami gyorsan betölt, megtalálják, és nem kell rá sütisáv.',
    lede: 'Ugyanazzal a gondossággal készítek weboldalt, mint a stúdió appjait: telefonon is gyors, a Google és az AI-keresők is értik, és nincs rajta követőkód, így sütisáv sem kell. Egy ingyenes beszélgetés után fix árajánlatot kapsz, a domain és a tárhely pedig a te nevedre szól.',
    cta: 'Kérj ajánlatot', cta2: 'Nézd meg, miket készítettem',
    includedH: 'Ami minden oldalban benne van',
    included: [
      ['Egyedi design', 'A te vállalkozásodra szabva, nem egy sablon a logóddal.'],
      ['Elsősorban telefonra', 'A legtöbben telefonról érkeznek, ezért arra tervezem és azon tesztelem, és gyenge kapcsolaton is gyorsan betölt.'],
      ['Keresőoptimalizálás alapjai', 'Címek, leírások, strukturált adatok, oldaltérkép, megosztási képek és Search Console-beállítás, hogy a Google értse, melyik oldal miről szól.'],
      ['AI-keresőkre felkészítve', 'Egyértelmű, a kérdésre azonnal válaszoló szövegek és llms.txt fájl, hogy a ChatGPT, a Claude és a Perplexity is pontosan írjon rólad.'],
      ['Jogi alapok', 'Impresszum, adatkezelési tájékoztató vázlata és süti nélküli látogatottságmérés, így nem kell hozzájárulást kérni.'],
      ['Igény szerint két nyelven', 'Magyar és angol változat, a keresők által várt módon összekötve.'],
      ['A tiéd marad', 'A domain és a tárhely a te nevedre szól, és a forráskódot is megkapod.'],
    ],
    kindsH: 'Miket készítek',
    kinds: [
      ['Bemutatkozó weboldal', 'Néhány világos oldal arról, mivel foglalkozol, mit csináltál már, és hogyan lehet elérni.'],
      ['Landing oldal', 'Egyetlen oldal egy apphoz, termékhez vagy kampányhoz, amelynek az a dolga, hogy a látogatóból letöltő vagy érdeklődő legyen.'],
      ['Tartalom- és adatoldalak', 'Adatokból generált, nagyobb oldalak, mint a WikiCatch és a WikiHunt több ezer helyszínoldala.'],
      ['Webplatformok', 'Ha bejelentkezés, fizetés vagy irányítópult is kell, az már <a href="/hu/munkak/">platformprojekt</a>.'],
    ],
    stepsH: 'Így dolgozom',
    steps: [
      ['Ingyenes beszélgetés', '30 perc arról, mire van szükséged, kinek szól az oldal, és mikorra kell.'],
      ['Fix árajánlat', 'Tételes ár és határidő írásban. Nincs óradíjas meglepetés.'],
      ['Tervezés és szöveg', 'Először az oldalszerkezet és a design, a szövegeket veled együtt írom vagy szerkesztem.'],
      ['Fejlesztés', 'Gyors, akadálymentes oldalak, keresőkre és megosztásra beállítva.'],
      ['Élesítés', 'Tesztelés valódi telefonokon, a domain bekötése, Search Console és látogatottságmérés beállítása.'],
      ['Karbantartás, ha kéred', 'Frissítések és kisebb módosítások utána, alkalmanként vagy havidíjért.'],
    ],
    sitesH: 'Oldalak, amelyeket én építettem és üzemeltetek',
    faqH: 'Gyakori kérdések',
    faq: [
      ['Mennyibe kerül egy weboldal?', 'Minden oldal más, ezért az első beszélgetés után fix, tételes árajánlatot kapsz. Az ár csak akkor változik, ha a feladat is.'],
      ['Mennyi idő alatt készül el?', 'Egy bemutatkozó oldal általában két-négy hét, attól függően, mennyi szöveg és fotó áll már készen.'],
      ['Kié lesz a weboldal?', 'A tiéd. A domain és a tárhely a te nevedre szól, és a forráskódot is megkapod.'],
      ['Kell sütisáv az oldalra?', 'Nem, ha semmi sem követi a látogatókat. Alapból süti nélküli látogatottságmérést használok, és kerülöm a külső beágyazásokat, így a legtöbb oldalon nincs szükség sütisávra. Ha hirdetési pixelt vagy beágyazott térképet szeretnél, azzal együtt jár a hozzájáruláskérés.'],
      ['Tudom majd én is szerkeszteni?', 'A kisebb szövegcserék a havi karbantartás részei. Ha gyakran szerkesztenéd magad, olyan megoldást választunk, amiben ez egyszerű.'],
      ['Webshopot is készítesz?', 'Igen, külön árajánlat alapján, igény szerint magyar fizetési és számlázási integrációkkal.'],
    ],
    endH: 'Meséld el, milyen oldalt szeretnél',
    end: `Írj a <a href="${mail('Weboldal ajánlatkérés')}">${EMAIL}</a> címre: mivel foglalkozik a vállalkozásod, mit kell elérnie az oldalnak, és milyen oldalak tetszenek. Általában egy munkanapon belül válaszolok.`,
  },
};

export function websitesPage(lang = 'en') {
  const o = OFFER[lang];
  const enquiry = mail(L(lang, 'Website enquiry', 'Weboldal ajánlatkérés'));
  const body = `<div class="wrap">
  <section class="page-hero">
    ${crumbs(lang, [home(lang), [o.eyebrow]])}
    <p class="eyebrow accent">${esc(o.eyebrow)}</p>
    <h1 style="max-width:20ch">${esc(o.h1)}</h1>
    <p class="lede">${esc(o.lede)}</p>
    <div class="btns" style="margin-top:1.75rem"><a class="btn btn-primary" href="${enquiry}">${esc(o.cta)} <span class="arr" aria-hidden="true">→</span></a><a class="btn btn-ghost" href="#sites">${esc(o.cta2)}</a></div>
  </section>
  <section class="section" aria-labelledby="h-incl">
    <div class="section-head"><h2 id="h-incl">${esc(o.includedH)}</h2></div>
    ${rowsHtml(o.included.map(([a, b]) => [a, '', esc(b)]))}
  </section>
  <section class="section" aria-labelledby="h-kinds">
    <div class="section-head"><h2 id="h-kinds">${esc(o.kindsH)}</h2></div>
    ${rowsHtml(o.kinds.map(([a, b]) => [a, '', b]))}
  </section>
  <section class="section" aria-labelledby="h-steps">
    <div class="section-head"><h2 id="h-steps">${esc(o.stepsH)}</h2></div>
    ${rowsHtml(o.steps.map(([a, b], i) => [a, String(i + 1).padStart(2, '0'), esc(b)]))}
  </section>
  <section class="section" id="sites" aria-labelledby="h-sites">
    <div class="section-head"><h2 id="h-sites">${esc(o.sitesH)}</h2></div>
    ${rowsHtml(SITES.map(([name, url, d]) => [name, '', `${esc(d[lang])}. <a href="${url}">${esc(name)} <span aria-hidden="true">→</span></a>`]))}
  </section>
  <section class="section prose" aria-labelledby="h-faq">
    <h2 id="h-faq">${esc(o.faqH)}</h2>
    ${o.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n    ')}
  </section>
  <section class="section" aria-labelledby="h-end">
    <h2 id="h-end">${esc(o.endH)}</h2>
    <p class="lede" style="margin-top:.75rem">${o.end}</p>
  </section>
</div>`;
  const url = P('websites', lang);
  return page({
    path: url, lang, key: 'websites', current: url,
    title: o.title, description: o.description,
    og: lang === 'hu' ? '/og/hu-websites.png' : '/og/websites.png',
    ld: [ORG, PERSON, breadcrumbs([home(lang), [o.eyebrow, url]]), {
      '@type': 'Service', '@id': `${SITE}${url}#service`, name: o.eyebrow, serviceType: L(lang, 'Website design and development', 'Weboldalkészítés'),
      description: o.description, provider: { '@id': `${SITE}/#org` }, areaServed: [{ '@type': 'Country', name: 'Hungary' }, { '@type': 'Place', name: 'Worldwide (remote)' }],
      availableLanguage: ['hu', 'en'], inLanguage: lang,
    }, {
      '@type': 'FAQPage', '@id': `${SITE}${url}#faq`, inLanguage: lang,
      mainEntity: o.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    }],
    body,
  });
}

// ---------------------------------------------------------------- /about/
export function aboutPage(lang = 'en') {
  const hu = lang === 'hu';
  const liveStore = APPS.filter((a) => a.appStoreId && !a.externalStore && a.status !== 'archived').length;
  const enquiry = mail(L(lang, 'Project enquiry', 'Projektmegkeresés'));
  const social = '<a href="https://x.com/AkosKomuves">X</a>, <a href="https://github.com/akoskomuves">GitHub</a>, <a href="https://www.linkedin.com/company/tall-poppy-studio/">LinkedIn</a>';
  const prose = hu ? `
    <h2>Rólam</h2>
    <p>Körülbelül tíz éve fejlesztek éles szoftvert, mikromobilitás, hírek, közbiztonság, vendéglátós fintech és fejlesztői eszközök területén. Én építettem a Tier első iOS-appját, és vittem az indulás előttől több millió felhasználóig; dolgoztam az ABC News appján a Bilue ügynökséggel és a Queensland Police Service terepappján a Concentrix Catalysttal; és én készítettem a Liven fogyasztói appját és kereskedői kasszáját. A részletek a <a href="/hu/munkak/">munkák oldalon</a> vannak.</p>
    <h2>A stúdió</h2>
    <p>A stúdiónak ma ${liveStore} appja érhető el az App Store-ban, webes termékei a MeritValue és a Kumano, és vannak nyílt forráskódú eszközei az npm-en, a PyPI-on és a GitHubon. Minden app támogatási e-mailje a <a href="mailto:${EMAIL}">${EMAIL}</a> címre érkezik, és én válaszolok rájuk.</p>
    <p>Minden nap AI-kódolóügynökökkel dolgozom, ezért néhány termék is ezt a munkamódot segíti: az <a href="/open-source/" hreflang="en">MCP-szerverek</a> (angolul) az App Store Connecttel és az App Store keresési adataival kötik össze az ügynököt.</p>
    <p>Ügyfeleknek is dolgozom: mobilappokat, webplatformokat és <a href="/hu/weboldal-keszites/">weboldalakat</a> készítek.</p>
    <h2>Kapcsolat</h2>
    <p>Projekttel kapcsolatban írj a <a href="${enquiry}">${EMAIL}</a> címre. Ha egy apphoz kell segítség, <a href="/hu/appok/#tamogatas">itt válaszd ki</a>. Máshol: ${social}.</p>`
    : `
    <h2>Akos</h2>
    <p>Akos has spent about ten years shipping production software, across mobility, news, public safety, hospitality fintech and developer tools. He built the first iOS app at Tier and carried it from pre-launch to millions of users; worked on the ABC News app with the agency Bilue and on a Queensland Police Service field app with Concentrix Catalyst; and built the consumer app and merchant point of sale at Liven. The details are on the <a href="/work/">work page</a>.</p>
    <h2>The studio</h2>
    <p>Today the studio has ${liveStore} apps live on the App Store under Akos’s developer account, web products in MeritValue and Kumano, and open-source tools on npm, PyPI and GitHub. Support email for every app goes to <a href="mailto:${EMAIL}">${EMAIL}</a> and is answered by Akos.</p>
    <p>The work runs with AI coding agents every day, which is why some of the products are tools for that way of working: the <a href="/open-source/">MCP servers</a> let an agent work with App Store Connect and App Store search data.</p>
    <p>The studio also builds for clients: mobile apps, web platforms and <a href="/websites/">websites</a>.</p>
    <h2>Get in touch</h2>
    <p>For a project, write to <a href="${enquiry}">${EMAIL}</a>. For help with an app, <a href="/apps/#support">pick it here</a>. Elsewhere: ${social}.</p>`;
  const body = `<div class="wrap narrow">
  <section class="page-hero">
    ${crumbs(lang, [home(lang), [t(lang, 'nav.about')]])}
    <p class="eyebrow accent">${esc(t(lang, 'nav.about'))}</p>
    <h1>${L(lang, 'One engineer, a studio name, and a lot of shipped apps.', 'Egy fejlesztő, egy stúdiónév és rengeteg kiadott app.')}</h1>
    <p class="lede">${hu
      ? `A Tall Poppy Studio ${esc(owner(lang))} független szoftverstúdiója Budapesten. Saját appokat ad ki, és ügyfeleknek is fejleszt.`
      : 'Tall Poppy Studio is the independent software studio of Akos Komuves, a software engineer in Budapest, Hungary. It publishes its own apps and builds software for clients.'}</p>
  </section>
  <section class="prose">${prose}
  </section>
</div>`;
  const url = P('about', lang);
  return page({
    path: url, lang, key: 'about', current: url, ogType: 'profile',
    title: L(lang, 'About Akos Komuves and Tall Poppy Studio', `Rólam: ${owner(lang)} és a Tall Poppy Studio`),
    description: hu
      ? `A Tall Poppy Studio ${owner(lang)} független szoftverstúdiója Budapesten. Körülbelül tíz év éles szoftverfejlesztés, korábban a Tiernél, az ABC Newsnál, a Queensland Police Service-nél és a Livennél.`
      : 'Tall Poppy Studio is the independent software studio of Akos Komuves, a software engineer in Budapest with about ten years of shipping production software, previously at Tier, ABC News, Queensland Police Service and Liven.',
    og: hu ? '/og/hu-about.png' : '/og/about.png',
    ld: [ORG, PERSON, breadcrumbs([home(lang), [t(lang, 'nav.about'), url]]), { '@type': 'AboutPage', url: `${SITE}${url}`, inLanguage: lang, mainEntity: { '@id': `${SITE}/about/#akos` } }],
    body,
  });
}

// ---------------------------------------------------------------- /contact/
// The impresszum (Ekertv. 4. §). Fields still null in data.mjs show as
// "⟨missing⟩" and are listed in LEGAL_MISSING, which build.mjs refuses to ship.
export const LEGAL_MISSING = ['name', 'seat', 'regNo', 'registry', 'taxNo'].filter((k) => !LEGAL[k])
  .concat(LEGAL.host.contact ? [] : ['host.contact']);

function legalRows(lang) {
  const v = (x) => (x ? esc(x) : `<mark>⟨${L(lang, 'missing', 'kitöltendő')}⟩</mark>`);
  const rows = lang === 'hu' ? [
    ['Szolgáltató', `${v(LEGAL.name)} (${esc(LEGAL.form)}). A ${esc(LEGAL.brand)} ${v(LEGAL.name)} márkaneve.`],
    ['Székhely', v(LEGAL.seat)],
    ['E-mail', `<a href="mailto:${LEGAL.email}">${LEGAL.email}</a>`],
    ['Nyilvántartó hatóság', v(LEGAL.registry)],
    ['Nyilvántartási szám', v(LEGAL.regNo)],
    ['Adószám', v(LEGAL.taxNo)],
    ...(LEGAL.euTaxNo ? [['Közösségi adószám', esc(LEGAL.euTaxNo)]] : []),
    ['Tárhelyszolgáltató', `${esc(LEGAL.host.name)}, ${esc(LEGAL.host.address)}; <a href="${esc(LEGAL.host.contact)}">${esc(LEGAL.host.contact.replace(/^https:\/\//, ''))}</a>`],
  ] : [
    ['Provider', `${v(LEGAL.name)}, a Hungarian sole trader (${esc(LEGAL.form)}). ${esc(LEGAL.brand)} is its trading name.`],
    ['Registered address', v(LEGAL.seat)],
    ['Email', `<a href="mailto:${LEGAL.email}">${LEGAL.email}</a>`],
    ['Registered with', v(LEGAL.registry)],
    ['Registration number', v(LEGAL.regNo)],
    ['Tax number', v(LEGAL.taxNo)],
    ...(LEGAL.euTaxNo ? [['EU VAT number', esc(LEGAL.euTaxNo)]] : []),
    ['Hosting', `${esc(LEGAL.host.name)}, ${esc(LEGAL.host.address)}; <a href="${esc(LEGAL.host.contact)}">${esc(LEGAL.host.contact.replace(/^https:\/\//, ''))}</a>`],
  ];
  return `<dl class="facts">${rows.map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('')}</dl>`;
}

export function contactPage(lang = 'en') {
  const hu = lang === 'hu';
  const url = P('contact', lang);
  const body = `<div class="wrap narrow">
  <section class="page-hero">
    ${crumbs(lang, [home(lang), [t(lang, 'nav.contact')]])}
    <p class="eyebrow accent">${esc(t(lang, 'nav.contact'))}</p>
    <h1>${L(lang, 'Write to a person.', 'Írj nekem.')}</h1>
    <p class="lede">${hu
      ? `Minden levél hozzám érkezik a <a href="mailto:${EMAIL}">${EMAIL}</a> címre, és általában egy munkanapon belül válaszolok. Magyarul és angolul is írhatsz.`
      : `Every email reaches Akos at <a href="mailto:${EMAIL}">${EMAIL}</a>, usually with a reply within one working day.`}</p>
  </section>
  <section class="prose">
    <h2>${L(lang, 'What are you writing about?', 'Miről írsz?')}</h2>
    <dl class="facts">
      <dt>${L(lang, 'A website', 'Weboldal')}</dt><dd>${hu
        ? `Írd meg, mivel foglalkozol, és mit kell elérnie az oldalnak. <a href="/hu/weboldal-keszites/">Így dolgozom</a> · <a href="${mail('Weboldal ajánlatkérés')}">Kérj ajánlatot</a>`
        : `Say what the business does and what the site should achieve. <a href="/websites/">How it works</a> · <a href="${mail('Website enquiry')}">Ask for a quote</a>`}</dd>
      <dt>${L(lang, 'An app or platform', 'App vagy platform')}</dt><dd>${hu
        ? `Mit szeretnél építeni, és mikorra? <a href="/hu/munkak/">Munkák</a> · <a href="${mail('Projektmegkeresés')}">Írj</a>`
        : `What do you want to build, and by when? <a href="/work/">Client work</a> · <a href="${mail('Project enquiry')}">Write</a>`}</dd>
      <dt>${L(lang, 'Help with an app', 'Segítség egy apphoz')}</dt><dd>${hu
        ? 'Írd meg, melyik appról van szó, milyen eszközt és rendszerverziót használsz, és mi történt. <a href="/hu/appok/#tamogatas">Appok támogatása</a>'
        : 'Say which app, which device and OS version, and what happened. <a href="/apps/#support">Support for every app</a>'}</dd>
      <dt>${L(lang, 'Press', 'Sajtó')}</dt><dd>${hu ? 'Logók, ikonok és bemutatkozó szöveg: <a href="/press/" hreflang="en">sajtóanyag</a> (angolul)' : 'Logos, icons and boilerplate: <a href="/press/">press kit</a>'}</dd>
      <dt>${L(lang, 'Elsewhere', 'Máshol')}</dt><dd><a href="https://www.linkedin.com/company/tall-poppy-studio/">LinkedIn</a> · <a href="https://github.com/akoskomuves">GitHub</a> · <a href="https://x.com/AkosKomuves">X</a></dd>
    </dl>
    <h2 id="${hu ? 'impresszum' : 'legal'}">${L(lang, 'Legal details', 'Impresszum')}</h2>
    <p class="muted">${hu
      ? 'Az elektronikus kereskedelmi szolgáltatásokról szóló 2001. évi CVIII. törvény 4. §-a szerinti adatok.'
      : 'The details Hungarian law requires on a commercial website (Act CVIII of 2001, section 4).'}</p>
    ${legalRows(lang)}
    <p class="muted small">${hu
      ? 'Ez az oldal nem követi a látogatókat, és nem használ sütiket. Csak a világos vagy sötét mód beállítását jegyzi meg a böngésződben.'
      : 'This site does not track visitors and sets no cookies. It only remembers your light or dark mode choice in your browser.'}</p>
  </section>
</div>`;
  return page({
    path: url, lang, key: 'contact', current: url,
    title: L(lang, 'Contact and legal details | Tall Poppy Studio', 'Kapcsolat és impresszum | Tall Poppy Studio'),
    description: hu
      ? `Írj a Tall Poppy Studiónak a ${EMAIL} címre weboldal, app vagy támogatás ügyében. Itt találod a stúdió impresszumát is.`
      : `Contact Tall Poppy Studio at ${EMAIL} about a website, an app project or app support, plus the studio’s legal details.`,
    og: hu ? '/og/hu-contact.png' : '/og/contact.png',
    ld: [ORG, breadcrumbs([home(lang), [t(lang, 'nav.contact'), url]]), { '@type': 'ContactPage', url: `${SITE}${url}`, inLanguage: lang, about: { '@id': `${SITE}/#org` } }],
    body,
  });
}
