import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("golvvarme-badrum-kostnad");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>Ett varmt badrumsgolv är skönt – men elgolvvärme som står på dygnet runt, året om, kan bli en märkbar post
        på elräkningen.</strong> Vad den kostar beror på hur stor effekt slingan har, hur varmt du kör och hur många
        timmar den faktiskt är igång. Här visar vi hur du räknar ut din egen kostnad och hur du sänker den utan att få
        kallt om fötterna.
      </p>

      <h2>El eller vatten i golvet?</h2>
      <p>
        Golvvärme i badrum är antingen elektrisk (en värmekabel eller värmematta i golvet) eller vattenburen (slingor
        kopplade till husets värmesystem). Med vattenburen golvvärme och värmepump kommer värmen från pumpen. Thermotech
        påpekar att det inte går att koppla direktverkande el på samma sätt. Den här guiden handlar främst om elektrisk
        golvvärme, som är vanligast i badrum i hus med radiatorer. Har du rör i golvet, läs{" "}
        <Link href="/guider/vattenburen-golvvarme-sank-forbrukningen">
          så drar du ner förbrukningen på vattenburen golvvärme
        </Link>
        .
      </p>

      <h2>Vad kostar golvvärmen? Räkna själv</h2>
      <p>Kostnaden får du fram i tre steg:</p>
      <ol>
        <li>
          <strong>Ta reda på effekten.</strong> Den står i installationsdokumentationen, på termostaten eller i
          elinstallatörens protokoll, i watt.
        </li>
        <li>
          <strong>Uppskatta hur stor del av tiden den är på.</strong> Termostaten slår av och på. Ju varmare du ställer
          in och ju kallare golvet är under, desto oftare är den på. Många smarta termostater visar exakt hur mycket den
          gått.
        </li>
        <li>
          <strong>Multiplicera med elpriset.</strong> Effekt i kW × timmar på × pris per kWh.
        </li>
      </ol>
      <Callout title="Räkneexempel med antaganden" tone="butter">
        <p>
          Antag ett badrum med en värmematta på 500 W totalt, som är igång en tredjedel av tiden. Det blir 0,5 kW × 8
          timmar = 4 kWh per dygn, eller ungefär 120 kWh i månaden. Med 2,50 kr/kWh allt inräknat kostar det cirka 300 kr
          i månaden. Alla tre siffrorna är antaganden – byt mot dina egna. Halverad drifttid halverar kostnaden.
        </p>
      </Callout>

      <h2>Så många kWh sparar du på att dra ner golvvärmen</h2>
      <p>
        Vi fortsätter med samma antaganden: 500 W som värmer 8 timmar per dygn. Står golvet på hela året blir det 1 460 kWh.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Åtgärd</th>
              <th>Mindre el per år</th>
              <th>Med 2,50 kr/kWh</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Helt avstängd i tre månader på sommaren</td>
              <td>365 kWh</td>
              <td>Cirka 910 kr</td>
            </tr>
            <tr>
              <td>Schema: 2 timmar mindre värme per dygn övriga nio månader</td>
              <td>274 kWh</td>
              <td>Cirka 680 kr</td>
            </tr>
            <tr>
              <td>Båda</td>
              <td>639 kWh</td>
              <td>Cirka 1 600 kr</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Ett golv på 1 000 W ger dubbelt så mycket. Värms resten av huset med direktverkande el blir vinsten mindre på
        vintern, eftersom elementen då får ersätta en del av värmen. Räkna på ditt eget golv i{" "}
        <Link href="/kalkylator#golvvarme">besparingskalkylatorn</Link>.
      </p>

      <h2>Vilken temperatur ska golvet ha?</h2>
      <p>
        Det finns ingen enda rätt temperatur – det beror på golvmaterial, hur stort badrummet är och vad du tycker känns
        skönt. Boverket betonar att golvvärmen ska kunna regleras så att golvet inte blir för varmt för fötterna, och att
        höga temperaturer kan torka ut trägolv. Börja lågt och höj en grad i taget tills golvet känns lagom. Varje grad du
        kan sänka minskar elförbrukningen.
      </p>
      <p>
        Boverket skriver också att energianvändningen ökar med golvtemperaturen. Klinker och plastmatta släpper lätt
        igenom värmen. Tjocka mattor ovanpå golvet isolerar, och då måste golvet bli varmare för samma effekt i rummet.
      </p>

      <h2>Så sänker du kostnaden</h2>
      <ul>
        <li>
          <strong>Stäng av eller sänk på sommaren.</strong> Boverket råder dig att undvika golvvärme när det inte är
          uppvärmningssäsong – den som står på längre än nödvändigt ökar energianvändningen påtagligt.
        </li>
        <li>
          <strong>Schemalägg.</strong> Badrummet behöver vara varmt när du duschar, inte mitt i natten eller när alla är
          på jobbet. En termostat med schema eller app kan sänka ett par grader resten av tiden.
        </li>
        <li>
          <strong>Undvik de dyraste timmarna.</strong> Ett golv i klinker och betong håller värmen en stund. Med en
          uppkopplad termostat kan du låta golvet vila under dyra kvartar.{" "}
          <Link href="/guider/uppkopplade-golvtermostater">Läs om uppkopplade golvtermostater</Link> och{" "}
          <Link href="/tester/plejd-golvtermostat-och-rela">vårt test av Plejds golvtermostat</Link>.
        </li>
        <li>
          <strong>Släpp inte ut värmen.</strong> Ett varmt badrum med öppen dörr värmer resten av huset med dyr el.
        </li>
      </ul>
      <Callout title="Byte av termostat är elinstallationsarbete" tone="clay">
        <p>
          En golvvärmetermostat sitter fast ansluten till elnätet. Enligt Elsäkerhetsverket ska elinstallationsarbete som
          du inte får göra själv utföras av ett registrerat elinstallationsföretag. Det gäller både att byta termostat och
          att lägga in ny golvvärme.
        </p>
      </Callout>

      <h2>Ska du lägga in ny golvvärme?</h2>
      <p>
        Boverket varnar för att golvvärme i ett hus med dåligt isolerad grund kan öka energianvändningen, eftersom mer
        värme går ner i marken. Thermotech skriver att det i våtrum alltid ska finnas ett godkänt tätskikt. Låt en
        fackman bedöma golvet och grunden innan du bestämmer dig.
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
          Thermotech:{" "}
          <a href="https://www.thermotech.se/insikter-och-referenser/produktinsikter/golvvarme-i-badrum/">
            Golvvärme i badrum
          </a>
        </li>
        <li>
          Elsäkerhetsverket:{" "}
          <a href="https://www.elsakerhetsverket.se/privatpersoner/anlita-ett-elinstallationsforetag">
            Anlita ett elinstallationsföretag
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Vad kostar golvvärme i badrummet per månad?",
            a: "Det beror på effekten, drifttiden och elpriset. En matta på 500 W som går en tredjedel av tiden drar ungefär 120 kWh i månaden, alltså cirka 300 kr vid 2,50 kr/kWh. Räkna med dina egna siffror.",
          },
          {
            q: "Ska man stänga av golvvärmen i badrummet på sommaren?",
            a: "Ja, Boverket råder dig att undvika golvvärme utanför uppvärmningssäsongen. Boverket påpekar samtidigt att fuktiga utrymmen kan behöva någon annan uppvärmning då.",
          },
          {
            q: "Får jag byta golvvärmetermostat själv?",
            a: "Nej, en fast ansluten termostat ska bytas av ett registrerat elinstallationsföretag.",
          },
        ]}
      />
    </ArticlePage>
  );
}
