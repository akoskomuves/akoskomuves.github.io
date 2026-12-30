// Hungarian copy for app and tool listings (taglines, categories, longer
// descriptions for the homepage cards). English copy stays in data.mjs; this
// file only adds the Hungarian side, keyed by slug. Tegezés, sentence case.

export const KIND_HU = {
  'Outdoors maps': 'Térképek a szabadba',
  'Music': 'Zene',
  'Driving': 'Jogosítvány',
  'Finance': 'Pénzügy',
  'Health & fitness': 'Egészség és fitnesz',
  'Productivity': 'Hatékonyság',
  'Culture': 'Kultúra',
  'Travel': 'Utazás',
  'Food & drink': 'Étel és ital',
  'Family': 'Család',
  'Photo & video': 'Fotó és videó',
  'Dev tools': 'Fejlesztői eszközök',
  'Open source': 'Nyílt forráskód',
};

export const GROUPS_HU = {
  outdoors: { name: 'A szabadban', blurb: 'Térképek és útitervek horgászoknak, vadászoknak és túrázóknak.' },
  learn: { name: 'Tanulás és alkotás', blurb: 'Vezetési vizsga, zene, fotó és videó.' },
  life: { name: 'Egészség és hétköznapok', blurb: 'Edzés, tea, napvédelem és közlekedés.' },
  money: { name: 'Pénz és munka', blurb: 'Cégértékelés és találmányok rögzítése.' },
  dev: { name: 'Fejlesztői eszközök', blurb: 'Eszközök appok fejlesztéséhez és növekedéséhez, sok közülük nyílt forráskódú.' },
};

// tagline: one line for /hu/appok/; desc: the longer homepage card text.
export const APPS_HU = {
  wikicatch: {
    tagline: 'Horgászhelyek térképe időjárással, szolunáris időkkel és fogásnaplóval.',
    desc: 'Horgászhelyek térképe az egész világról, víztípus szerint szűrve, valós idejű időjárással és szolunáris adatokkal, halfaj-adatbázissal és fotós fogásnaplóval.',
  },
  wikihunt: {
    tagline: 'GPS vadásztérképek földhasználati határokkal, széllel és vadászati előrejelzéssel.',
    desc: 'Vadásztérképek köz- és magánterületi határokkal, domborzati rétegekkel, szél- és vadmozgás-előrejelzéssel. Jelöld a lesállásokat, csapásokat és kamerákat, tervezd a vadászatot, és naplózd a terítéket.',
  },
  kumano: {
    tagline: 'Ingyenes, napról napra haladó útiterv a Kumano Kodóhoz.',
    desc: 'Napokra bontva tervezi meg a japán Kumano Kodo Nakahechi útvonalát: távolságok és szintemelkedés, falvak, ahol aludni lehet, és mikor érdemes foglalni, buszos kiszállási pontok és GPX-fájlok, az út menti történetekkel és szokásokkal. Angolul, japánul és kínaiul.',
  },
  tanpalya: {
    tagline: 'Forgalmi vizsgaútvonalak térképen, GPS-es gyakorlásrögzítéssel.',
    desc: 'Mind a hivatalos B kategóriás vizsgaútvonal 50 vizsgavárosban, térképen, offline is. Rögzítsd GPS-szel az órát, és az app felismeri, melyik vizsgaútvonalat jártad be, így tanuló és oktató is látja, mi van még hátra a vizsgáig.',
  },
  notehunter: {
    tagline: 'Hallásfejlesztés és zeneelmélet iPhone-ra, iPadre és Macre.',
    desc: 'Hallásfejlesztés hangokra, hangközökre és ritmusra, lapról olvasás és teljes zeneelmélet-kurzus egyetlen appban, iPhone-ra, iPadre és Macre.',
  },
  meritvalue: {
    tagline: 'Részvények belső értéke, a SEC-jelentésekből számolva.',
    desc: 'Több mint 6000 amerikai tőzsdei cég értékelése minden éjjel, egy determinisztikus, verziókövetett motorral; minden szám visszakövethető ahhoz a jelentéshez, amelyből származik. Azt kérdezi, megéri-e tisztességes áron birtokolni egy vállalkozást, nem azt, hogy felmegy-e az árfolyam.',
  },
  kufu: {
    tagline: 'Konditermi és saját testsúlyos edzés, eszközön futó edzővel.',
    desc: 'Erőnléti ciklusok és saját testsúlyos progressziók egy tervben, az Apple Health-re építve, Apple Watch-apppal, fotóból rögzített étkezéssel és az Apple Intelligence-szel az eszközön futó edzővel.',
  },
  'invention-capture': {
    tagline: 'Mondd el a találmányodat, és strukturált leírást kapsz, az eszközön.',
    desc: 'Rögzíti a találmányt, ahogy megszületik, hanggal és fotókkal, és strukturált találmányi bejelentéssé alakítja, teljesen az iPhone-on. PDF-be és JSON-ba exportál.',
  },
  kotone: {
    tagline: 'Hallgatószoba Japán és Kína hagyományos zenéjéhez.',
    desc: 'Koto, shakuhachi, gagaku, guqin, erhu és pekingi opera. Minden felvétel közkincs vagy Creative Commons licencű, az Internet Archive-ból szól, és kézzel katalogizált, eredeti írásos címmel, licenccel és forrással.',
  },
  shrd: {
    tagline: 'Taxizz együtt az arra tartó utasokkal, és osszátok meg a viteldíjat.',
    desc: 'Találd meg a közelben az azonos irányba tartó utasokat, beszéljétek meg az utat chatben, és kapjatok igazságos, automatikus költségmegosztást.',
  },
  gaiwan: {
    tagline: 'Gongfu teaidőzítő és napló az általad ivott teákhoz.',
    desc: 'Mi van a teásszekrényedben, hogy sikerült az egyes főzetek, és honnan jött a levél. Az adatok az eszközön maradnak, fiók nélkül.',
  },
  tuuvi: {
    tagline: 'Napvédelem családoknak: UV-riasztások és fényvédő-emlékeztetők.',
    desc: 'Akár nyolc családi profil, személyre szabott fényvédő- és újrakenés-emlékeztetőkkel a valós idejű UV-index, az életkor, a bőrtípus és a napi rutin alapján. Követés és reklám nélkül.',
  },
  rubin: {
    tagline: 'Open gate videó és RAW fotók iPhone-on, filmes megjelenéssel.',
    desc: 'Kameraapp, amely a teljes szenzorról rögzít open gate videót egyenesen az iPhone-ra, és 48 MP-es ProRAW és valódi RAW fotókat készít, kézi vezérléssel, Apple Loggal, LUT-okkal és felvétel közben is látható filmes megjelenésekkel.',
  },
  kranked: {
    tagline: 'App Store-kulcsszórangsorok és kutatás független fejlesztőknek.',
    desc: 'Nézd meg, hol rangsorol az appod egy kulcsszóra, találj új kulcsszavakat, és figyeld a versenytársakat, az Apple saját nyilvános adataiból, drága előfizetés nélkül.',
  },
  wikibubbles: {
    tagline: 'Merülő- és sznorkelezőhelyek az egész világon.',
    desc: 'Merülő- és sznorkelezőhelyek tengeri élővilággal és körülményekkel, merülési naplóval. Még elérhető az App Store-ban és a Google Playen, de már nem fejlesztjük aktívan.',
  },
};

export const OSS_HU = {
  'appstoreconnect-mcp': {
    tagline: 'MCP-szerver az App Store Connect API-hoz.',
    desc: 'MCP-szerver az App Store Connect API-hoz. Árak (vásárlóerő-paritás szerinti újraszámolással a régiók között), előfizetések és ajánlatok, TestFlight-buildek és app-metaadatok kezelése egy AI-kódolóügynökből.',
  },
  'kranked-mcp': {
    tagline: 'App Store-kulcsszókutatás az AI-kódolóasszisztensedhez.',
    desc: 'App Store-kulcsszókutatás az AI-kódolóasszisztensedhez. Kérdezd meg Claude-ot, a Cursort vagy bármely MCP-klienst, mennyire nehéz és népszerű egy kulcsszó, és hol rangsorol rá az appod. Helyben fut az Apple nyilvános végpontjain, fiók és API-kulcs nélkül.',
  },
  'aso-cross-localization': { tagline: 'Claude Code-skill az App Store kereszt-lokalizációhoz.' },
  'meritvalue-skills': { tagline: 'Skillek tőzsdei cégek tulajdonosi szemléletű értékeléséhez.' },
};
