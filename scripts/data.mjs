// Single source of truth for the studio's products. scripts/build.mjs turns
// this into the homepage cards, /apps/, the per-app hub pages, llms.txt,
// sitemap.xml and the JSON-LD. Edit here, then run `node scripts/build.mjs`.
//
// Status must be true on the day it is written. Checked 2026-12-30 against
// the public App Store lookup for developer 1478520249 and App Store Connect.

export const SITE = 'https://tallpoppystudio.com';
export const EMAIL = 'akos@tallpoppystudio.com';
export const PT = '120404971'; // App Store provider token, as in notehunter/campaign.js
export const UPDATED = '2026-12-30';

// The owner's name in each language (Hungarian puts the family name first)
// and the impresszum data that Hungarian law (Ekertv. 4. §) requires on a
// commercial site. Values come from the EV register via the accountant;
// null means "not confirmed yet" and the build refuses to publish the
// legal section until every field is filled (see scripts/build.mjs).
export const OWNER = { en: 'Akos Komuves', hu: 'Kőműves Ákos' };
// Confirmed by the accountant session 2026-12-02 from the NAV törzsadat
// report of 2026-06-10. Tall Poppy Studio is a brand of the sole trader.
// The VAT line is optional on an impresszum and is left off on purpose: it
// would have to change the day the AAM status ends (2027 limit: 22M Ft).
// Tax regime (átalányadó etc.) does not belong here either.
export const LEGAL = {
  name: 'Kőműves Ákos e.v.',  // as in the EV register, with the required e.v. suffix
  form: 'egyéni vállalkozó',
  brand: 'Tall Poppy Studio',
  seat: '6750 Algyő, Tüskevár utca 13.',
  regNo: '62399450',     // EV nyilvántartási szám
  // Historical name, used on Akos's say-so 2026-12-02; check against the EV-register
  // certificate (NAV Ügyfélportál → Vállalkozói Ügysegéd) and correct if it differs.
  registry: 'Belügyminisztérium Nyilvántartások Vezetéséért Felelős Helyettes Államtitkárság (Egyéni Vállalkozók Nyilvántartása)',
  taxNo: '92113073-1-26',
  euTaxNo: 'HU92113073',
  email: 'akos@tallpoppystudio.com',
  host: { name: 'GitHub, Inc.', address: '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA', contact: 'https://support.github.com/contact' },
};

export const STATUS = {
  live: 'Live',
  beta: 'Beta',
  maintained: 'Maintained',
  archived: 'Archived',
};

export const GROUPS = [
  { id: 'outdoors', name: 'Outdoors', blurb: 'Maps and guides for people who fish, hunt and walk.' },
  { id: 'learn', name: 'Learn & create', blurb: 'Driving tests, music, photos and video.' },
  { id: 'life', name: 'Health & everyday life', blurb: 'Training, tea, sun care and getting around.' },
  { id: 'money', name: 'Money & work', blurb: 'Valuing companies and recording inventions.' },
  { id: 'dev', name: 'Developer tools', blurb: 'Tools for building and growing apps, many of them open source.' },
];

// kind = the chip shown on the card. platforms use Apple's names.
export const APPS = [
  {
    slug: 'wikicatch', name: 'WikiCatch', group: 'outdoors', kind: 'Outdoors maps',
    status: 'live', platforms: ['iOS'], featured: true,
    tagline: 'A fishing spots map with weather, solunar times and a catch log.',
    desc: 'A worldwide map of fishing spots, filterable by water type, with real-time weather and solunar data, a fish species database and catch logging with photos.',
    url: 'https://wikicatch.app', urlLabel: 'wikicatch.app', appStoreId: '6758548046',
    privacy: 'https://wikicatch.app/privacy', terms: 'https://wikicatch.app/terms',
    shot: 'wikicatch', shotAlt: 'The WikiCatch map: fishing spots around Loch Lomond with a spot card',
    category: 'SportsApplication',
  },
  {
    slug: 'wikihunt', name: 'WikiHunt', group: 'outdoors', kind: 'Outdoors maps',
    status: 'live', platforms: ['iOS'], featured: true,
    tagline: 'GPS hunting maps with land ownership, wind and hunt forecasts.',
    desc: 'Hunting maps with public and private land boundaries, topographic layers, wind and game activity forecasts. Mark stands, trails and cameras, plan hunts and log harvests.',
    url: 'https://wikihunt.app', urlLabel: 'wikihunt.app', appStoreId: '6760655517',
    support: 'https://wikihunt.app/support', privacy: 'https://wikihunt.app/privacy',
    shot: 'wikihunt', shotAlt: 'The WikiHunt map near Bozeman with land ownership shading',
    category: 'NavigationApplication',
  },
  {
    slug: 'kumano', name: 'Kumano', group: 'outdoors', kind: 'Travel',
    status: 'live', platforms: ['Web'], web: true,
    tagline: 'A free day-by-day planner for walking the Kumano Kodo.',
    desc: 'Plans the Nakahechi trail of the Kumano Kodo in Japan day by day: distances and climbs, villages to sleep in and when to book them, bus exits and GPX files, with the stories and customs along the way. In English, Japanese and Chinese.',
    url: 'https://kumano.app', urlLabel: 'kumano.app', price: 'Free, on the web',
    privacy: 'https://kumano.app/privacy',
    category: 'TravelApplication',
  },
  {
    slug: 'notehunter', name: 'NoteHunter', group: 'learn', kind: 'Music',
    status: 'live', platforms: ['iOS', 'iPadOS', 'macOS'], featured: true,
    tagline: 'Ear training and music theory for iPhone, iPad and Mac.',
    desc: 'Ear training for notes, intervals and rhythm, sight reading, and a full music theory course, in one app for iPhone, iPad and Mac.',
    url: '/notehunter/', urlLabel: 'NoteHunter page', appStoreId: '1584522362',
    support: '/notehunter/support/', privacy: '/notehunter/privacy/',
    shot: 'notehunter', shotAlt: 'NoteHunter ear training: a note plays and you pick its name',
    category: 'EducationalApplication', hub: 'existing',
  },
  {
    slug: 'tanpalya', name: 'TanPálya', group: 'learn', kind: 'Driving',
    status: 'live', platforms: ['iOS', 'Android'], featured: true,
    tagline: 'Hungarian driving-test routes on a map, with GPS lesson tracking.',
    desc: 'Every official category B exam route in 50 Hungarian test cities on a map, offline. Record a lesson with GPS and the app recognises which exam route you drove, so students and instructors can see what is left before the test. In Hungarian.',
    url: 'https://tanpalya.com', urlLabel: 'tanpalya.com', appStoreId: '6791619018',
    play: 'https://play.google.com/store/apps/details?id=com.akoskomuves.astroute',
    support: 'https://tanpalya.com/tamogatas/', privacy: 'https://tanpalya.com/adatvedelem/', terms: 'https://tanpalya.com/aszf/',
    shot: 'tanpalya', shotAlt: 'TanPálya’s map of the Szeged exam routes, 14 of 35 already driven',
    category: 'EducationalApplication',
  },
  {
    slug: 'meritvalue', name: 'MeritValue', group: 'money', kind: 'Finance',
    status: 'live', platforms: ['Web', 'iOS', 'MCP'], featured: true,
    tagline: 'Intrinsic stock valuations computed from SEC filings.',
    desc: 'More than 6,000 US-listed companies valued nightly by a deterministic, version-controlled engine, with every figure traceable to the filing it came from. It asks whether a business is worth owning at a fair price, not whether the stock will go up.',
    url: 'https://www.meritvalue.com', urlLabel: 'meritvalue.com', appStoreId: '6795664202',
    price: 'Free download on the App Store; paid plans on the web, see <a href="https://www.meritvalue.com/pricing">meritvalue.com/pricing</a>',
    support: 'https://www.meritvalue.com/support', privacy: 'https://www.meritvalue.com/privacy', terms: 'https://www.meritvalue.com/terms',
    shot: 'meritvalue', shotAlt: 'MeritValue on the web: the Apple Inc. valuation page with figures from the filings',
    category: 'FinanceApplication', web: true,
  },
  {
    slug: 'kufu', name: 'Kufu', group: 'life', kind: 'Health & fitness',
    status: 'live', platforms: ['iOS', 'watchOS'], featured: true,
    tagline: 'Gym and calisthenics training with an on-device coach.',
    desc: 'Strength cycles and calisthenics progressions in one plan, built on Apple Health with an Apple Watch app, nutrition logging from a photo, and a coach that runs on device with Apple Intelligence.',
    url: 'https://kufuapp.com', urlLabel: 'kufuapp.com', appStoreId: '6760716466',
    privacy: 'https://kufuapp.com/privacy',
    shot: 'kufu', shotAlt: 'The Kufu home screen: today’s goal, muscle recovery and the next workout',
    category: 'HealthApplication',
  },
  {
    slug: 'invention-capture', name: 'Invention Capture', group: 'money', kind: 'Productivity',
    status: 'live', platforms: ['iOS'],
    tagline: 'Talk through an invention; get a structured disclosure, on device.',
    desc: 'Records an invention as it happens, by voice and photos, and turns it into a structured invention disclosure entirely on the iPhone. Exports PDF and JSON.',
    url: '/invention-capture/', urlLabel: 'Invention Capture page', appStoreId: '6778804651',
    privacy: 'https://github.com/akoskomuves/privacy-policies/wiki/Invention-Capture-Privacy-Policy',
    category: 'BusinessApplication', noDomain: true,
  },
  {
    slug: 'kotone', name: 'Kotone', group: 'learn', kind: 'Culture',
    status: 'live', platforms: ['Web'],
    tagline: 'A listening room for traditional music of Japan and China.',
    desc: 'Koto, shakuhachi, gagaku, guqin, erhu and Peking opera. Every recording is public domain or Creative Commons, streamed from the Internet Archive and catalogued by hand with original-script titles, licence and source.',
    url: 'https://kotone.co', urlLabel: 'kotone.co',
    price: 'Free to listen on the web',
    category: 'MusicApplication', web: true,
  },
  {
    slug: 'shrd', name: 'SHRD', group: 'life', kind: 'Travel',
    status: 'live', platforms: ['iOS', 'Android'],
    tagline: 'Share a taxi with riders heading your way and split the fare.',
    desc: 'Find nearby riders going the same direction, chat to coordinate the ride, and get a fair, automatic cost breakdown.',
    url: 'https://www.shrdapp.com', urlLabel: 'shrdapp.com', appStoreId: '6755481627',
    play: 'https://play.google.com/store/apps/details?id=com.akoskomuves.taxibuddyandroid',
    support: 'https://www.shrdapp.com/support.html', privacy: 'https://www.shrdapp.com/privacy.html',
    category: 'TravelApplication',
  },
  {
    slug: 'gaiwan', name: 'Gaiwan', group: 'life', kind: 'Food & drink',
    status: 'live', platforms: ['iOS', 'watchOS'],
    tagline: 'A gongfu tea timer and journal for the tea you drink.',
    desc: 'What is in your tea cabinet, how each pot went and where the leaf came from. Data stays on the device, with no account.',
    url: '/gaiwan/', urlLabel: 'Gaiwan page', appStoreId: '6814422371',
    support: '/gaiwan/', privacy: '/gaiwan/privacy/',
    category: 'LifestyleApplication', hub: 'existing',
  },
  {
    slug: 'tuuvi', name: 'Tuuvi', group: 'life', kind: 'Family',
    status: 'maintained', platforms: ['iOS'],
    tagline: 'Sun care for families: UV alerts and SPF reapply reminders.',
    desc: 'Up to eight family profiles with personalised SPF and reapply reminders based on real-time UV, age, skin type and daily routine. No tracking, no ads.',
    url: '/tuuvi/', urlLabel: 'Tuuvi page', appStoreId: '6752693234',
    support: '/tuuvi/', privacy: '/tuuvi/privacy/',
    category: 'HealthApplication', hub: 'existing',
  },
  {
    slug: 'rubin', name: 'Rubin', group: 'learn', kind: 'Photo & video',
    status: 'live', platforms: ['iOS'],
    tagline: 'Open gate video and RAW photos on iPhone, with film looks.',
    desc: 'A camera app that records open gate video from the whole sensor straight to the iPhone and takes 48 MP ProRAW and true RAW photos, with manual controls, Apple Log, LUTs and film looks you can see while you shoot.',
    url: '/rubin/', urlLabel: 'Rubin page', appStoreId: '6820894814',
    support: '/rubin/support/', privacy: '/rubin/privacy/',
    shot: 'rubin', shotAlt: 'The Rubin viewfinder recording open gate video in Apple Log 2, with manual exposure controls',
    category: 'PhotographyApplication', noDomain: true,
  },
  {
    slug: 'kranked', name: 'Kranked', group: 'dev', kind: 'Dev tools',
    status: 'live', platforms: ['iOS'],
    tagline: 'App Store keyword rankings and research for indie developers.',
    desc: 'Check where your app ranks for a keyword, find new keywords and watch competitors, using Apple’s own public data, without an expensive subscription.',
    url: '/kranked/', urlLabel: 'Kranked page', appStoreId: '6755593681',
    privacy: 'https://github.com/akoskomuves/privacy-policies/wiki/Kranked-PP',
    shot: 'kranked', shotAlt: 'The Kranked dashboard: tracked keywords, average rank and fastest climbers',
    category: 'DeveloperApplication', noDomain: true,
  },
  {
    slug: 'wikibubbles', name: 'WikiBubbles', group: 'outdoors', kind: 'Outdoors maps',
    status: 'archived', platforms: ['iOS', 'Android'],
    tagline: 'Dive and snorkel sites worldwide.',
    desc: 'Dive and snorkel sites with marine life and conditions, and a dive log. Still on the App Store and Google Play; no longer in active development here.',
    url: 'https://apps.apple.com/us/app/wikibubbles-snorkeling-spots/id6744599608', urlLabel: 'App Store',
    play: 'https://play.google.com/store/apps/details?id=com.familydog.wikibubbles',
    hub: 'none', category: 'TravelApplication', externalStore: true,
  },
];

export const OSS = [
  {
    slug: 'appstoreconnect-mcp', name: 'appstoreconnect-mcp', group: 'dev', kind: 'Open source',
    status: 'live', platforms: ['MCP'], lang: 'TypeScript', license: 'MIT',
    tagline: 'An MCP server for the App Store Connect API.',
    desc: 'Manage prices (including purchasing-power-parity rebalancing across territories), subscriptions and offers, TestFlight builds and app metadata from an AI coding agent.',
    links: [
      ['npm', 'https://www.npmjs.com/package/@akoskomuves/appstoreconnect-mcp'],
      ['GitHub', 'https://github.com/akoskomuves/appstoreconnect-mcp'],
    ],
    install: 'npx -y @akoskomuves/appstoreconnect-mcp',
    npm: '@akoskomuves/appstoreconnect-mcp',
  },
  {
    slug: 'kranked-mcp', name: 'kranked-mcp', group: 'dev', kind: 'Open source',
    status: 'live', platforms: ['MCP'], lang: 'Python', license: 'MIT',
    tagline: 'App Store keyword research for your AI coding assistant.',
    desc: 'Ask Claude, Cursor or any MCP client how hard a keyword is, how popular it is and where your app ranks. Runs locally on Apple’s public endpoints, no account or API key.',
    links: [
      ['PyPI', 'https://pypi.org/project/kranked-mcp/'],
      ['GitHub', 'https://github.com/akoskomuves/kranked'],
    ],
    install: 'claude mcp add kranked -- uvx kranked-mcp',
    pypi: 'kranked-mcp',
  },
  {
    slug: 'aso-cross-localization', name: 'aso-cross-localization', group: 'dev', kind: 'Open source',
    status: 'live', platforms: ['Claude Code skill'], lang: 'Python', license: 'MIT',
    tagline: 'A Claude Code skill for App Store cross-localization.',
    desc: 'Stack keywords in the secondary localizations each App Store storefront indexes: locale tables, a scoring playbook and a validator for the bundle.',
    links: [['GitHub', 'https://github.com/akoskomuves/aso-cross-localization']],
  },
  {
    slug: 'meritvalue-skills', name: 'meritvalue-skills', group: 'dev', kind: 'Open source',
    status: 'live', platforms: ['Agent skills'], license: 'MIT',
    tagline: 'Skills for valuing public companies like an owner.',
    desc: 'Free frameworks for moats, DCF, reverse DCF and expected return. Connect the MeritValue MCP for reproducible numbers from SEC filings.',
    links: [['GitHub', 'https://github.com/akoskomuves/meritvalue-skills']],
  },
];

export const appStoreUrl = (id, ct) =>
  `https://apps.apple.com/app/apple-store/id${id}?pt=${PT}&ct=${encodeURIComponent(ct)}&mt=8`;
