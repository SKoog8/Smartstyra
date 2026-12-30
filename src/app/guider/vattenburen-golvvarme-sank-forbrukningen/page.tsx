import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("vattenburen-golvvarme-sank-forbrukningen");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Vattenburen golvvärme är rör i golvet där varmt vatten från till exempel en värmepump värmer rummen.
        </strong>{" "}
        Du drar ner förbrukningen genom att sänka temperaturen på vattnet först och finjustera rum för rum sedan. Varje grad
        lägre inomhus ger ungefär fem procent mindre energi till värmen, enligt Energimyndighetens tumregel.
      </p>

      <h2>Börja med framledningen, inte med termostaterna</h2>
      <p>
        Framledningen är temperaturen på vattnet som går ut i golvet. Ju lägre den är, desto mindre el behöver en värmepump
        för samma värme. Därför är det värmekurvan du ska ändra först.
      </p>
      <ol>
        <li>Öppna alla rumstermostater, så att vattnet går fram i alla slingor.</li>
        <li>Sänk värmekurvan ett steg i pumpen.</li>
        <li>Vänta minst ett dygn, gärna två. Ett betonggolv reagerar långsamt.</li>
        <li>Upprepa tills det kallaste rummet är precis lagom.</li>
        <li>Dra sedan ner termostaten bara i de rum som är för varma.</li>
      </ol>
      <p>
        För golvvärme skriver NIBE att den högsta framledningstemperaturen normalt ska ställas mellan 35 och 45 grader.
        Kontrollera också vad din golvleverantör tillåter. Så ändrar du kurvan på en NIBE-pump står i{" "}
        <Link href="/guider/stall-in-varmekurvan-nibe">guiden om NIBE:s värmekurva</Link>.
      </p>

      <h2>Sänk rum för rum: så mycket ger det</h2>
      <Callout title="Räkneexempel med antaganden" tone="butter">
        <p>Huset använder 7 000 kWh el om året till uppvärmning, och du betalar 2,50 kr/kWh.</p>
        <ul>
          <li>Hela huset en grad lägre: 7 000 × 5 % = 350 kWh, cirka 875 kr om året</li>
          <li>
            En femtedel av ytan två grader lägre: 7 000 × 20 % × 10 % = 140 kWh, cirka 350 kr om året
          </li>
        </ul>
        <p>
          Den andra siffran är i överkant. Rum bredvid läcker in värme genom väggar och öppna dörrar, så håll dörren stängd
          till rum som ska vara svalare.
        </p>
      </Callout>
      <p>
        Räkna på din egen förbrukning i{" "}
        <Link href="/kalkylator#vattenburen-golvvarme">besparingskalkylatorn</Link>.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Rum</th><th>Så kan du tänka</th></tr>
          </thead>
          <tbody>
            <tr><td>Vardagsrum och kök</td><td>Styr med kurvan. Termostaten bromsar när solen eller spisen värmer.</td></tr>
            <tr><td>Sovrum och gästrum</td><td>Sänk en till två grader och ha dörren stängd.</td></tr>
            <tr><td>Badrum</td><td>Håll det varmt nog för att torka upp efter duschen.</td></tr>
            <tr><td>Förråd och groventré</td><td>Sänk, men håll frostfritt och torrt.</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Lönar sig nattsänkning med golvvärme?</h2>
      <p>
        Sällan. Boverket beskriver golvvärme i betong som ett trögt system, där det tar tid innan en ändring märks i
        rummet. Golvet hinner knappt svalna innan det ska värmas igen. En jämn och låg temperatur är enklare, och pumpen
        slipper ta igen en stor sänkning på morgonen. Ska ni vara borta i flera dagar är det däremot värt att sänka. Läs
        mer i <Link href="/guider/nattsankning-lonar-det-sig">nattsänkning – lönar det sig?</Link>
      </p>

      <h2>Mattor och golv som stänger in värmen</h2>
      <p>
        Boverket skriver att isolerande golvmaterial kräver högre temperatur i golvet för att ge samma värme i rummet. Tjocka
        mattor ovanpå golvet isolerar också. Klinker och plastmatta släpper igenom värmen lättare. Är ett rum alltid kallt,
        prova att ta bort mattan innan du höjer värmen i hela huset.
      </p>

      <h2>När behövs en injustering?</h2>
      <p>
        Är vissa rum för varma och andra för kalla är flödet mellan slingorna ofta ojämnt. Boverket skriver att injustering
        sänker energianvändningen, eftersom inga rum blir för varma och vattnets temperatur kan hållas lägre. Det är ofta ett
        jobb för en specialist.
      </p>
      <p>
        Uppkopplad rumsreglering kan hjälpa till. Uponor uppger att deras automatiska balansering sparar upp till 20 procent
        jämfört med ett obalanserat system utan rumsreglering. Det är tillverkarens egen siffra och ett bästa fall. Är
        systemet redan inställt blir vinsten mindre.
      </p>
      <Callout title="Två saker att tänka på" tone="clay">
        <p>
          Stäng inte av de flesta slingorna samtidigt. Då minskar flödet, och värmepumpen kan få svårt att bli av med
          värmen. Ska rumstermostater med fast elanslutning bytas ska det göras av ett registrerat elinstallationsföretag.
        </p>
      </Callout>

      <h2>Stäng av golvvärmen på sommaren</h2>
      <p>
        Boverket råder dig att undvika golvvärme utanför uppvärmningssäsongen. Golv som står på längre än nödvändigt ökar
        energianvändningen påtagligt. Har du elslinga i badrummet gäller andra siffror, och dem går vi igenom i{" "}
        <Link href="/guider/golvvarme-badrum-kostnad">guiden om golvvärme i badrummet</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Boverket:{" "}
          <a href="https://www.boverket.se/sv/energiguiden/energirenovera-smahus/5.valja_atgarder/golvvarme/">
            Installera golvvärme
          </a>
        </li>
        <li>
          Boverket:{" "}
          <a href="https://www.boverket.se/sv/energiguiden/energirenovera-smahus/5.valja_atgarder/vattenburna_varmesystem/">
            Injustera och styr värmesystemet
          </a>
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/hushall/spara-energi-enkla-tips/">
            Spara energi – enkla tips
          </a>
        </li>
        <li>
          NIBE:{" "}
          <a href="https://img.polarpumpen.se/pfiles/MAN_6254000V,03V__6cd96fa6-13ed-48e4-9c81-90ee05e00c12.pdf">
            Installatörshandbok NIBE S735
          </a>
        </li>
        <li>
          Uponor:{" "}
          <a href="https://brandportal.uponor.com/m/32a78d29cfc8b0d9/original/TI-Smatrix-SE-1116282-v4.pdf">
            Teknisk information Smatrix
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur drar man ner förbrukningen på vattenburen golvvärme?",
            a: "Öppna termostaterna, sänk värmekurvan ett steg i taget och vänta ett till två dygn mellan ändringarna. Dra sedan ner termostaten bara i rum som är för varma.",
          },
          {
            q: "Ska man sänka golvvärmen på natten?",
            a: "Sällan med betonggolv. Golvet är trögt och hinner knappt svalna innan det ska värmas igen. En jämn, låg temperatur fungerar bättre.",
          },
          {
            q: "Vilken framledningstemperatur ska golvvärme ha?",
            a: "Så låg som möjligt med behaglig värme inne. NIBE skriver att den högsta framledningen normalt ska ställas mellan 35 och 45 grader. Kontrollera vad ditt golv tål.",
          },
        ]}
      />
    </ArticlePage>
  );
}
