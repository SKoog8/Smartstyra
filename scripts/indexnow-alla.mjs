// Skickar nya och ändrade sidor för ALLA våra sajter till IndexNow (Bing, Yandex, Seznam m.fl.).
// Körs en gång per dygn av .github/workflows/indexnow-alla.yml.
// En sida skickas när den är ny i sitemapen eller har fått ny <lastmod>. Första gången skickas alla.
// Ny sajt: lägg nyckelfilen i sajtens public/ och lägg till en rad i SAJTER.
import fs from "node:fs";

const GEMENSAM = "58949f118379931ac029770aa9cd66fe";
const SAJTER = {
  "www.avkastat.se": GEMENSAM,
  "www.xn--batterihlsa-s8a.se": GEMENSAM,
  "www.beredskapshyllan.se": "79cbcc58b4dd63b30335d41af06b6729",
  "www.cashbacka.se": GEMENSAM,
  "dagsrapporten.se": GEMENSAM,
  "dnatestet.se": "f06d1d5e9259528656da2610df89a6c9",
  "www.xn--egetfretag-icb.se": "0e51f2d73a4842e9140f41206de01b84",
  "www.entillinkomst.se": GEMENSAM,
  "www.extremsporter.se": "c9079f52ce9f2edf4519e98023b9a560",
  "www.filterkontrollen.se": GEMENSAM,
  "flexmarknad.se": GEMENSAM,
  "www.friskvilla.se": GEMENSAM,
  "www.fritidshuset.se": GEMENSAM,
  "gratisresan.se": GEMENSAM,
  "kostaringet.se": "a258de3b48853174c358a722610e2ad4",
  "kostarmindre.se": "80cd068f272f7b8a427cfbbbb562b750",
  "kryptokoll.se": GEMENSAM,
  "www.kvittramedia.se": GEMENSAM,
  "nyprovat.se": GEMENSAM,
  "smartstyra.se": "5cc1e01de4dbe14680bd7d30b19828fd",
  "spadelskollen.se": GEMENSAM,
  "testfavoriten.se": GEMENSAM,
};
const KARTA = { "kostaringet.se": "sitemap-index.xml" };
const FIL = ".indexnow-state.json";

const state = fs.existsSync(FIL) ? JSON.parse(fs.readFileSync(FIL, "utf8")) : {};
const sov = (ms) => new Promise((r) => setTimeout(r, ms));

async function hamta(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`${url} svarade ${res.status}`);
  return res.text();
}

// Returnerar { adress: lastmod } och följer sitemap-index ett steg.
async function lasSitemap(url) {
  const xml = await hamta(url);
  const sidor = {};
  if (xml.includes("<sitemapindex")) {
    for (const [, del] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) Object.assign(sidor, await lasSitemap(del.trim()));
    return sidor;
  }
  for (const [, block] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1].trim().replaceAll("&amp;", "&");
    if (loc) sidor[loc] = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1].trim() ?? "";
  }
  return sidor;
}

// Nyckelfilen måste vara publicerad på samma domän. Vänta en stund om en deploy pågår.
async function vantaPaNyckel(url, nyckel) {
  for (let i = 1; ; i++) {
    const text = await hamta(url).catch(() => "");
    if (text.trim() === nyckel) return;
    if (i >= Number(process.env.FORSOK || 20)) throw new Error(`nyckelfilen ${url} saknas`);
    await sov(30000);
  }
}

const fel = [];
for (const [host, key] of Object.entries(SAJTER)) {
  try {
    const keyLocation = `https://${host}/${key}.txt`;
    await vantaPaNyckel(keyLocation, key);
    const alla = await lasSitemap(`https://${host}/${KARTA[host] ?? "sitemap.xml"}`);
    const sidor = Object.fromEntries(Object.entries(alla).filter(([u]) => new URL(u).host === host));
    if (!Object.keys(sidor).length) throw new Error("sitemapen har inga adresser på den här domänen");
    const fore = state[host] ?? {};
    const urls = Object.keys(sidor).filter((u) => fore[u] !== sidor[u]);
    for (let i = 0; i < urls.length; i += 10000) {
      const res = await fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ host, key, keyLocation, urlList: urls.slice(i, i + 10000) }),
        signal: AbortSignal.timeout(60000),
      });
      if (res.status !== 200 && res.status !== 202) throw new Error(`IndexNow svarade ${res.status}: ${await res.text()}`);
    }
    state[host] = sidor;
    console.log(`OK   ${host}: ${urls.length} av ${Object.keys(sidor).length} sidor skickade`);
  } catch (e) {
    fel.push(host);
    console.log(`FEL  ${host}: ${e.message}`);
  }
}

fs.writeFileSync(FIL, JSON.stringify(state));
if (fel.length) {
  console.log(`\n${fel.length} sajter misslyckades: ${fel.join(", ")}`);
  process.exit(1);
}
