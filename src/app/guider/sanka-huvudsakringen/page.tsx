import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("sanka-huvudsakringen");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Huvudsäkringen är säkringen där elen kommer in i huset, och den bestämmer hur mycket ström du kan ta ut
          samtidigt.
        </strong>{" "}
        Hos de flesta nätbolag avgör den också den fasta delen av elnätsavgiften. Har du en större säkring än du
        behöver betalar du alltså extra varje månad för kapacitet du aldrig använder. Att sänka den är en av få
        åtgärder som sänker elräkningen utan att du behöver ändra något i vardagen, så länge den nya säkringen
        räcker till.
      </p>

      <h2>Vad du sparar på en mindre huvudsäkring</h2>
      <p>
        Hur mycket det handlar om beror helt på ditt nätbolag. Här är den fasta avgiften för villor med trefas hos tre
        av de största nätbolagen, hämtad från deras egna prislistor. Alla priser är per månad inklusive moms.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Huvudsäkring</th>
              <th>Ellevio</th>
              <th>Vattenfall Eldistribution</th>
              <th>E.ON Syd</th>
              <th>E.ON Stockholm</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>16 A</td>
              <td>450 kr</td>
              <td>481 kr</td>
              <td>638 kr*</td>
              <td>514 kr*</td>
            </tr>
            <tr>
              <td>20 A</td>
              <td>590 kr</td>
              <td>674 kr</td>
              <td>835 kr</td>
              <td>718 kr</td>
            </tr>
            <tr>
              <td>25 A</td>
              <td>740 kr</td>
              <td>844 kr</td>
              <td>1 074 kr</td>
              <td>960 kr</td>
            </tr>
            <tr>
              <td>35 A</td>
              <td>1 130 kr</td>
              <td>1 158 kr</td>
              <td>1 564 kr</td>
              <td>1 484 kr</td>
            </tr>
            <tr>
              <td>Gäller från</td>
              <td>1 juni 2026</td>
              <td>1 januari 2026</td>
              <td>1 oktober 2026</td>
              <td>1 oktober 2026</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        Vattenfall anger priset per år (till exempel 8 085 kr för 20 A). Vi har delat med tolv och avrundat. * E.ON:s
        pris för 16 A gäller abonnemanget för villor som använder mer än 8 000 kWh om år. E.ON Syd gäller Skåne,
        Blekinge, Halland, Småland, östra Götaland och Örebro, E.ON Stockholm gäller Danderyd, Enköping, Åkersberga och
        södra Uppland. Källor: prislistorna från{" "}
        <a href="https://www.ellevio.se/globalassets/content/priserabonnemang-pdf/2026/sakring/sakringsabonnemang-16-63a_260601.pdf">
          Ellevio
        </a>
        ,{" "}
        <a href="https://www.vattenfalleldistribution.se/abonnemang-och-avgifter/avtal-och-avgifter/elnatsavgifter/sakringsabonnemang-16-63a/">
          Vattenfall Eldistribution
        </a>{" "}
        och <a href="https://www.eon.se/el/elnat/elnaetsabonnemang-priser">E.ON</a>, kontrollerade 30 november 2026.
      </p>
      <p>
        Hos alla fyra är överföringsavgiften per kWh densamma oavsett säkringsstorlek för en vanlig villa, så det är
        bara den fasta avgiften som ändras. Så mycket sparar du per år på att gå ner ett steg:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Sänkning</th>
              <th>Ellevio</th>
              <th>Vattenfall Eldistribution</th>
              <th>E.ON Syd</th>
              <th>E.ON Stockholm</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>25 → 20 A</td>
              <td>1 800 kr/år</td>
              <td>2 040 kr/år</td>
              <td>2 865 kr/år</td>
              <td>2 910 kr/år</td>
            </tr>
            <tr>
              <td>20 → 16 A</td>
              <td>1 680 kr/år</td>
              <td>2 310 kr/år</td>
              <td>2 370 kr/år</td>
              <td>2 445 kr/år</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Har du ett annat nätbolag hittar du din säkring och avgift på fakturan eller på nätbolagets Mina sidor. Läs
        också <Link href="/guider/effektavgift-natbolag">vad de största nätbolagen tar betalt för</Link>, eftersom en
        del nätbolag har effektavgift och då spelar säkringen en annan roll. Vill du kunna gå ner i säkring utan att den
        löser ut när allt går samtidigt?{" "}
        <Link href="/guider/lastbalansering-och-effektvakt">Läs om lastbalansering och effektvakt</Link>.
      </p>

      <Callout title="Räkneexempel: lönar det sig?" tone="mint">
        <p>
          Med Vattenfall Eldistributions priser sparar du 10 125 − 8 085 = 2 040 kronor om året på att gå från 25 till
          20 A. Hos E.ON Syd blir samma sänkning cirka 2 865 kronor om året.
        </p>
        <p>
          Kostnaden är elinstallatörens arbete. Dela offerten med besparingen per år, så ser du hur lång tid det tar
          innan ändringen har betalat sig. Kostar arbetet till exempel 2 000 kronor och du sparar 2 040 kronor om året
          har du tjänat in det på ungefär ett år. Byt ut siffrorna mot ditt nätbolags priser och installatörens offert.
        </p>
      </Callout>

      <h2>Hur stor säkring behöver du?</h2>
      <p>
        Vattenfall Eldistribution ger en tumregel för hur mycket som ryms i varje storlek. Siffrorna är ungefärliga
        och beror på anläggningen:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Huvudsäkring</th>
              <th>Maximalt effektuttag</th>
              <th>Årsförbrukning, riktvärde</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>16 A</td>
              <td>11 kW</td>
              <td>0–20 000 kWh</td>
            </tr>
            <tr>
              <td>20 A</td>
              <td>14 kW</td>
              <td>20 000–25 000 kWh</td>
            </tr>
            <tr>
              <td>25 A</td>
              <td>17 kW</td>
              <td>25 000–30 000 kWh</td>
            </tr>
            <tr>
              <td>35 A</td>
              <td>24 kW</td>
              <td>30 000–40 000 kWh</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Enligt Vattenfall klarar sig de flesta som bara har hushållsel, utan elvärme eller värmepump, med 16 A. Det
        som avgör är ändå inte årsförbrukningen utan hur mycket du drar på en gång. En villa som förbrukar lite över
        året kan behöva en större säkring om elpannan, bastun och laddboxen går samtidigt.
      </p>

      <h2>Så tar du reda på dina toppar</h2>
      <p>Det finns tre sätt, från enklast till mest exakt:</p>
      <ol>
        <li>
          <strong>Räkna på märkskyltarna.</strong> Vattenfall föreslår att du läser av effekten på apparaternas
          märkskyltar och lägger ihop dem som kan gå samtidigt. Börja med de stora: elpatron eller elpanna,
          värmepump, laddbox, spis, ugn, bastu, torktumlare och varmvattenberedare.
        </li>
        <li>
          <strong>Titta på förbrukningen hos nätbolaget.</strong> På Mina sidor ser du ofta förbrukningen per timme.
          Tänk på att det är ett medelvärde. En timme med 8 kWh kan innehålla några minuter då huset drog betydligt
          mer.
        </li>
        <li>
          <strong>Mät i realtid.</strong> En mätare på elmätarens P1-port visar effekten nästan i realtid, så att du
          ser de korta topparna. Vill du se varje fas för sig kan en elinstallatör montera en energimätare i
          elcentralen. Det är det bästa underlaget, eftersom det är fasen som belastas mest som löser ut säkringen. Se <Link href="/guider/mat-din-elforbrukning">guiden om att mäta elförbrukningen</Link>.
        </li>
      </ol>
      <p>
        Mät helst under den kallaste delen av vintern. Det är då värmepumpen tar hjälp av elpatronen och toppen blir
        som högst.
      </p>

      <Products ids={["tibber-pulse-p1", "shelly-pro-3em"]} />

      <h2>Sänk toppen först, säkringen sedan</h2>
      <p>
        Om du ligger strax över gränsen för en mindre säkring kan det räcka att jämna ut topparna. Boverket skriver
        att du med en belastningsvakt, som kort kopplar bort till exempel en elpanna eller en elbilsladdare när huset
        drar för mycket, kanske kan välja en lägre säkring utan att riskera strömavbrott. Läs mer i guiden om{" "}
        <Link href="/guider/lastbalansering-och-effektvakt">lastbalansering och effektvakt</Link>.
      </p>
      <p>
        Det finns också enklare saker: låt laddboxen ladda på natten, kör inte bastun och torktumlaren samtidigt och
        styr varmvattenberedaren till timmar då resten av huset drar lite. Det sistnämnda går att lösa med{" "}
        <Link href="/guider/styr-varmvattenberedaren-med-kontaktor">en kontaktor</Link>.
      </p>

      <h2>Så går bytet till</h2>
      <p>
        Bytet ska göras av ett registrerat elinstallationsföretag. Hos Vattenfall Eldistribution går det till så att
        installatören gör ändringen och skickar en färdiganmälan, och nätbolaget ändrar sedan ditt abonnemang från
        det datum då arbetet gjordes. Att sänka säkringen kostar ingenting hos Vattenfall, du betalar bara
        installatören.
      </p>
      <p>
        Tänk på att Vattenfall bara tillåter en ändring av huvudsäkringen per tolvmånadersperiod. Om du sänker för
        mycket och strömmen börjar gå kan du alltså inte bara byta tillbaka direkt. Att höja igen kan dessutom kosta
        en anslutningsavgift om du hamnar i ett högre intervall. Vattenfalls intervall är 16–25 A, 35 A och 50–63 A.
        Andra nätbolag har egna regler, så fråga ditt nätbolag innan du bestämmer dig.
      </p>
      <p>
        Vill du räkna på vad du sparar på att flytta förbrukningen till billigare timmar kan du prova{" "}
        <Link href="/kalkylator">kalkylatorn</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Vattenfall Eldistribution:{" "}
          <a href="https://www.vattenfalleldistribution.se/elnatsanslutning/min-elanlaggning/valj-ratt-huvudsakring/">Välj rätt huvudsäkring</a>{" "}
          och{" "}
          <a href="https://www.vattenfalleldistribution.se/elnatsanslutning/min-elanlaggning/andra-huvudsakring/">Ändra huvudsäkring</a>
        </li>
        <li>
          Ellevio:{" "}
          <a href="https://www.ellevio.se/globalassets/content/priserabonnemang-pdf/2026/sakring/sakringsabonnemang-16-63a_260601.pdf">Säkringsabonnemang 16–63 A från 1 juni 2026 (pdf)</a>
        </li>
        <li>
          Vattenfall Eldistribution:{" "}
          <a href="https://www.vattenfalleldistribution.se/abonnemang-och-avgifter/avtal-och-avgifter/elnatsavgifter/sakringsabonnemang-16-63a/">Säkringsabonnemang 16–63 A, prislista 2026</a>
        </li>
        <li>
          E.ON Energidistribution:{" "}
          <a href="https://www.eon.se/el/elnat/elnaetsabonnemang-priser">Elnätsabonnemang och priser, från 1 oktober 2026</a>
        </li>
        <li>
          Boverket:{" "}
          <a href="https://www.boverket.se/sv/energiguiden/energirenovera-smahus/3.viktiga_hansyn/energi/">Energi- och effektbehov</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Får jag byta huvudsäkring själv?",
            a: "Nej. Bytet ska göras av ett registrerat elinstallationsföretag, som också anmäler ändringen till nätbolaget så att abonnemanget ändras.",
          },
          {
            q: "Vad händer om säkringen är för liten?",
            a: "Den kan lösa ut när du använder mycket el samtidigt, och då blir huset strömlöst tills den är bytt. Hos Vattenfall får du bara ändra säkringen en gång per tolvmånadersperiod, så räkna med marginal.",
          },
          {
            q: "Räcker 16 A till en villa?",
            a: "Enligt Vattenfall räcker 16 A för de flesta som bara har hushållsel. Har du elvärme, värmepump med elpatron eller laddbox beror det på hur mycket som går samtidigt – mät eller låt en elinstallatör räkna på det.",
          },
        ]}
      />
    </ArticlePage>
  );
}
