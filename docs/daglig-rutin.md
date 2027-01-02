# Daglig guide – rutin

En ny guide publiceras på smartstyra.se varje morgon. Följ stegen i ordning. Publicera hellre ingenting
än en guide med fel fakta.

## 1. Utgå från senaste main

```
git fetch origin main && git checkout main && git pull origin main
npm install
```

All publicering sker direkt på `main` – det är den grenen Vercel publicerar.

## 1b. Uppdatera veckans elprisprognos (om det behövs)

Kolla `data/veckoprognos.json`. Om dagens datum ligger efter `to`, och Tibber har publicerat en ny prognos på
https://tibber.com/se/elprisprognos:

- Fyll i `week`, `from`, `to` (måndag–söndag), `checkedAt` (i dag) och snittpriset per elområde i öre/kWh
  exklusive skatter (`areas.SE1.avg` osv.), precis som Tibber anger dem.
- Skriv `summary` och varje `note` **med egna ord** – kopiera aldrig Tibbers meningar. Bara fakta: vad som
  påverkar priset (vind, kärnkraft, överföring, gaspriser) och var.
- Har Tibber inte publicerat en ny prognos än: ändra ingenting. Sidan döljer en gammal prognos av sig själv.
- Committa den här ändringen separat ("Elprisprognos vecka NN"), även om ingen guide publiceras.

## 1c. Kontrollera elavtalsjämförelsen (om `checkedAt` är äldre än 30 dagar)

Om `checkedAt` i `data/elavtal.json` är mer än 30 dagar gammalt: kontrollera månadsavgift, påslag, kampanjer och
funktioner på varje elbolags egen sida (länkarna finns i filen). Uppdatera bara det du kan bekräfta på bolagets
sida, lämna `null` eller tom sträng annars, och sätt `checkedAt` till i dag. Committa separat
("Elavtal kontrollerade ÅÅÅÅ-MM-DD").

## 1d. Flexmarknaden (en gång i månaden)

Efter den 5:e varje månad: kör `node scripts/flex-prishistorik.mjs`, som hämtar förra månadens priser från Svenska
kraftnäts Mimer till `data/flex/svk-priser.json`. Jämför en siffra med Svenska kraftnäts månadsrapport innan du committar
("Svk-priser ÅÅÅÅ-MM").

Om `checkedAt` i `data/flex/leverantorer.json` är mer än 30 dagar gammalt: kontrollera avgifter, krav och publicerade
belopp på varje leverantörs egen sida (länkarna står under `kallor`), och kompatibilitetslistorna i
`data/flex/kompatibilitet.json`. Flowers fasta nivå (`fastNiva` och `historik`) publiceras varje månad. Lägg bara in det du
kan bekräfta. Saknas uppgiften blir den `null`, som visas som "Uppgift saknas". Hitta aldrig på ersättningar, och blanda
inte ihop leverantörernas belopp med Svenska kraftnäts priser. En ny leverantör läggs in med `"status": "utkast"` och visas
inte förrän Martin har godkänt den. Sätt `checkedAt` och `verifierad` till i dag och committa separat
("Flexmarknaden kontrollerad ÅÅÅÅ-MM-DD").

## 2. Välj ämne

Ta den första punkten i `docs/guide-ideer.md` som inte är avbockad. Kontrollera i `src/lib/guides.ts` att
ämnet inte redan täcks av en befintlig guide. Gör det det: bocka av punkten med en kommentar och ta nästa.

## 3. Researcha

- Läs förstahandskällor: myndigheter (Energimyndigheten, Ei, Skatteverket, Boverket, Elsäkerhetsverket),
  tillverkarnas egna sidor och nätbolagens prislistor. Forum och jämförelsesajter är bara ledtrådar.
- Kontrollera att allt med datum, belopp och regler gäller **i dag**. Regler har ändrats nyligen, t.ex.
  effektavgiften (kravet upphävt juni 2026), 60-öringen (borta från 2026) och grönt avdrag (15 % solceller,
  50 % batteri och laddbox).
- Kan du inte bekräfta en uppgift: skriv inte den, eller formulera den försiktigt och hänvisa läsaren
  till källan ("kontrollera hos ditt nätbolag").

## 4. Skriv guiden

Kopiera en befintlig guide som mall, t.ex. `src/app/guider/effektavgift/page.tsx`.

**Innehåll**

- 500–900 ord på svenska, du-tilltal, korta stycken, konkreta råd. Skriv som en kunnig vän, inte som en
  broschyr. Inga utropstecken, inga floskler som "i dagens samhälle".
- En inledning som säger varför ämnet spelar roll för elräkningen.
- Mellanrubriker (`<h2>`) som matchar det folk söker på.
- Minst ett räkneexempel eller en tabell där det passar (`<Callout>` eller `<div className="table-wrap"><table>`).
- `<Faq>` med tre vanliga frågor och korta svar.
- Minst två länkar till befintliga guider (`<Link href="/guider/...">`), och gärna till `/kalkylator`.
- En definition av ämnet i första stycket, i fetstil – "**X är …**" – så att sökmotorer kan citera den.
- En `<h2>Källor</h2>` sist före `<Faq>`, med länkar till förstahandskällorna du använt (myndigheter och tillverkare).
- Lägg till guidens slug i rätt ämne i `src/lib/topics.ts` (Tibber, värme, elavtal och elnät, smarta hem), så att den syns på ämnessidan.
- Sätt aldrig fältet `reviewed` i `src/lib/guides.ts` på en ny guide. Det betyder att Martin har faktagranskat guiden, och det gör han själv i efterhand.
- Handlar guiden om ett visst märke: sätt `marken: ["nibe"]` på guiden i `src/lib/guides.ts`, så visas märkets logga. Använd bara nycklar som redan finns i `src/lib/loggor.ts`. Finns inte märket där, hoppa över fältet och hämta ingen ny logga.
- Elinstallationsarbete: skriv alltid att det ska göras av ett registrerat elinstallationsföretag.

**Ärlighet – viktigt**

- Bara produkterna i `src/lib/tests.ts` är testade hemma (av Martin). Dem får du länka till med `<TestLink slug="..." />`.
  Skriv aldrig att någon annan produkt är testad, och aldrig "bäst i test". Hitta inte på erfarenheter.
- Hitta inte på siffror, priser, besparingar eller citat. Räkneexempel ska visa hur man räknar, med
  tydliga antaganden.
- Produktkort (`<Products ids={[...]} />`) får bara använda produkter som redan finns i
  `data/products.json`. Lägg inte till nya produkter eller Amazon-länkar i den dagliga rutinen.
- Nämner guiden Tibber kan `<TibberInvite />` läggas in en gång, sent i texten.

**Registrera guiden**

Lägg till guiden **först** i `GUIDES` i `src/lib/guides.ts`:

- `slug`: kort, med bindestreck, utan å/ä/ö (å→a, ä→a, ö→o)
- `title`: rubriken på sidan
- `seoTitle`: bara om titeln är längre än ca 50 tecken – en kortare variant för sökresultaten
- `description`: 100–160 tecken, säljande och konkret
- `published` och `updated`: dagens datum (ÅÅÅÅ-MM-DD)
- `art`: välj den illustration i `src/components/GuideArt.tsx` (`ART_KEYS`) som passar ämnet bäst, t.ex. `elbil`, `varmepump`, `sol`, `pris` eller `hus`. Skicka också `art: meta.art` till `ogImage` i guidens `opengraph-image.tsx`.
- `minutes`: ungefärlig lästid (ord / 130)
- `tone`: `mint`, `sky`, `butter` eller `clay` – välj en annan än guiden som ligger närmast under
- `theme`: `Använd mindre`, `Flytta i tid` eller `Styr automatiskt`

Kopiera `src/app/guider/effektavgift/opengraph-image.tsx` till den nya guidens mapp och byt slug.

Bocka av ämnet i `docs/guide-ideer.md` med `[x]` och lägg till sluggen efter.

## 5. Kontrollera

```
node scripts/check-seo.mjs
npx tsc --noEmit
npm run build
```

Alla tre ska gå igenom. Läs sedan igenom guiden en gång till och leta efter:

- påståenden du inte har en källa för
- stavfel och engelska ord
- trasiga länkar (sluggen måste finnas i `src/lib/guides.ts`)

## 6. Publicera

```
git add -A
git commit -m "Ny guide: <titel>"
git push origin main
```

Om pushen misslyckas för att main har ändrats: `git pull --rebase origin main`, bygg igen och pusha.

När sidan är live (Vercel tar ungefär 90 sekunder) meddelar du Bing och andra sökmotorer via IndexNow:

```
node scripts/indexnow.mjs /guider/<slug>
```

Går anropet inte fram från miljön du kör i gör det inget. Sitemapen läses ändå av sökmotorerna.

## 7. Sammanfatta

Avsluta med en kort sammanfattning på svenska till Martin:

- guidens titel och adress (`https://smartstyra.se/guider/<slug>`)
- de viktigaste källorna
- uppgifter du valde bort eller formulerade försiktigt, och varför

Hittar du inget ämne som går att skriva om med säkra fakta: ändra ingenting och förklara kort varför.
