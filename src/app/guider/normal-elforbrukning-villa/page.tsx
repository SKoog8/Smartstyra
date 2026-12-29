import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("normal-elforbrukning-villa");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>En genomsnittlig villa i Sverige förbrukar ungefär 20 000 kWh el per år, enligt Konsumenternas
        energimarknadsbyrå.</strong> Värms huset med fjärrvärme eller något annat än el hamnar förbrukningen ofta runt
        5 000 kWh. Men snittet säger inte så mycket om just ditt hus. Här är siffrorna, hur förbrukningen fördelar sig
        över året och hur du ser om din egen är rimlig.
      </p>

      <h2>Normal elförbrukning per år</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Bostad</th>
              <th>Ungefärlig förbrukning per år</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Villa med el till värme och varmvatten</td>
              <td>cirka 20 000 kWh</td>
            </tr>
            <tr>
              <td>Villa som inte värms med el (t.ex. fjärrvärme)</td>
              <td>cirka 5 000 kWh</td>
            </tr>
            <tr>
              <td>Större lägenhet</td>
              <td>cirka 5 000 kWh</td>
            </tr>
            <tr>
              <td>Mindre lägenhet (etta, liten tvåa)</td>
              <td>cirka 2 000 kWh</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Siffrorna är genomsnitt från Konsumenternas energimarknadsbyrå. Var i landet du bor, hur stort och välisolerat
        huset är, hur många ni är och vilken uppvärmning ni har avgör var just du hamnar. En villa med bergvärme använder
        normalt betydligt mindre el än en med direktverkande el, eftersom värmepumpen hämtar det mesta av värmen ur
        marken.
      </p>

      <h2>Så fördelar sig förbrukningen över året</h2>
      <p>
        Med elvärme är vintern dyr och sommaren billig. Energimarknadsbyrån har räknat på en villa som använder 20 000 kWh
        per år, med 2025 års genomsnittliga elkostnad på cirka 2,06 kr/kWh allt inräknat:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Månad</th>
              <th>Elkostnad</th>
              <th>Månad</th>
              <th>Elkostnad</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Januari</td>
              <td>5 768 kr</td>
              <td>Juli</td>
              <td>1 236 kr</td>
            </tr>
            <tr>
              <td>Februari</td>
              <td>4 944 kr</td>
              <td>Augusti</td>
              <td>1 236 kr</td>
            </tr>
            <tr>
              <td>Mars</td>
              <td>4 944 kr</td>
              <td>September</td>
              <td>2 060 kr</td>
            </tr>
            <tr>
              <td>April</td>
              <td>4 120 kr</td>
              <td>Oktober</td>
              <td>3 296 kr</td>
            </tr>
            <tr>
              <td>Maj</td>
              <td>2 472 kr</td>
              <td>November</td>
              <td>4 120 kr</td>
            </tr>
            <tr>
              <td>Juni</td>
              <td>1 648 kr</td>
              <td>December</td>
              <td>5 356 kr</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Januari kostar alltså nästan fem gånger så mycket som juli. Tabellen bygger på 2025 års priser. I vinter är
        spotpriset i södra Sverige betydligt högre, så räkna med högre belopp där.
      </p>

      <h2>Är din förbrukning normal?</h2>
      <ol>
        <li>
          <strong>Hämta din årsförbrukning.</strong> Den står på elnätsfakturan eller på nätbolagets Mina sidor, ofta
          med förbrukning per timme.
        </li>
        <li>
          <strong>Jämför med ett liknande hus.</strong> Samma uppvärmning, storlek och del av landet. Energideklarationen,
          om huset har en, visar husets beräknade energianvändning.
        </li>
        <li>
          <strong>Titta på natten.</strong> Förbrukningen klockan 3 på natten är husets grundlast – det som alltid går.{" "}
          <Link href="/guider/mat-din-elforbrukning">Så mäter du grundlasten</Link>.
        </li>
      </ol>
      <Callout title="Räkneexempel: vad kostar 1 000 kWh extra?" tone="butter">
        <p>
          Antag att ditt hus använder 23 000 kWh i stället för 20 000 och att elen kostar 2,50 kr/kWh allt inräknat. De
          3 000 extra kilowattimmarna kostar då 3 000 × 2,50 = 7 500 kr per år. Priset är ett antagande – använd ditt
          eget från fakturan, eller räkna i <Link href="/kalkylator">kalkylatorn</Link>.
        </p>
      </Callout>

      <h2>Högre än normalt? Börja här</h2>
      <ul>
        <li>
          <strong>Uppvärmningen</strong> är nästan alltid den största posten. En grad lägre inomhus sparar ungefär fem
          procent av energin till uppvärmning enligt Energimyndigheten.
        </li>
        <li>
          <strong>Värmepumpens tillsats.</strong> Om elpatronen går ofta kan förbrukningen bli mycket högre än den
          borde. Se över <Link href="/guider/stall-in-varmekurvan-nibe">värmekurvan</Link>.
        </li>
        <li>
          <strong>
            Varmvatten, elbil, spabad och <Link href="/guider/bastu-elkostnad">bastu</Link>
          </strong>{" "}
          kan tillsammans dra flera tusen kilowattimmar per år.
        </li>
      </ul>
      <p>
        Fler tips finns i <Link href="/guider/hogt-elpris-sank-elrakningen">10 sätt att sänka elräkningen i vinter</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Konsumenternas energimarknadsbyrå:{" "}
          <a href="https://www.energimarknadsbyran.se/el/dina-elavtal-och-kostnader/elhandelsavtalet/elforbrukning/normal-elforbrukning-och-elkostnad-for-villa/">
            Normal elförbrukning och elkostnad för villa
          </a>{" "}
          och{" "}
          <a href="https://www.energimarknadsbyran.se/el/dina-elavtal-och-kostnader/elhandelsavtalet/elforbrukning/normal-elforbrukning-och-elkostnad-for-lagenhet/">
            för lägenhet
          </a>
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/hushall/spara-energi-enkla-tips/">
            Spara energi – enkla tips
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur mycket el drar en villa per månad?",
            a: "En villa som använder 20 000 kWh per år ligger i snitt på drygt 1 650 kWh per månad, men med elvärme är det betydligt mer i januari och mycket mindre i juli.",
          },
          {
            q: "Hur mycket el drar en villa utan elvärme?",
            a: "Ungefär 5 000 kWh per år enligt Konsumenternas energimarknadsbyrå, om värme och varmvatten kommer från till exempel fjärrvärme.",
          },
          {
            q: "Var ser jag min egen förbrukning?",
            a: "På elnätsfakturan och på nätbolagets Mina sidor, där du oftast kan se förbrukningen per månad, dag och timme.",
          },
        ]}
      />
    </ArticlePage>
  );
}
