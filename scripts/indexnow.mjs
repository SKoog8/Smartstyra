// Meddelar Bing, Yandex, Seznam och andra sökmotorer med IndexNow att sidor är nya eller ändrade.
// Nyckelfilen ligger i public/5cc1e01de4dbe14680bd7d30b19828fd.txt och visar att vi äger domänen.
// Kör efter en publicering: node scripts/indexnow.mjs (alla sidor i sitemap) eller
// node scripts/indexnow.mjs /guider/slug /guider/annan (bara de sidorna).
const HOST = "smartstyra.se";
const KEY = "5cc1e01de4dbe14680bd7d30b19828fd";
const SITE = `https://${HOST}`;

let urls = process.argv.slice(2).map((p) => (p.startsWith("http") ? p : SITE + p));
if (urls.length === 0) {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} för ${urls.length} adresser`);
