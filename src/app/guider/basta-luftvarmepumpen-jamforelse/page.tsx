import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import OffertBox from "@/components/OffertBox";
import QuickPicks from "@/components/QuickPicks";
import { Products } from "@/components/ProductCard";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("basta-luftvarmepumpen-jamforelse");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          En luft-luftvärmepump hämtar värme ur uteluften och blåser ut den i huset genom en innedel på väggen eller
          golvet.
        </strong>{" "}
        I ett hus med direktverkande el eller elpanna är det ofta den investering som sänker elräkningen mest per
        satsad krona. Här jämför vi fyra vanliga märken i Sverige – Mitsubishi Electric, Panasonic, Toshiba och
        Daikin – i den minsta storleken, som passar ett öppet bottenplan i en vanlig villa.
      </p>

      <QuickPicks
        picks={[
          {
            need: "Kallt inlandsklimat",
            pick: "Mitsubishi Electric Hero 2.0",
            why: "lägst garanterade drifttemperatur i jämförelsen, −35 °C.",
          },
          {
            need: "Mest värme ur en liten pump",
            pick: "Toshiba Daiseikai 10",
            why: "4,9 kW vid −15 °C och högst SCOP för kallt klimat (4,6) av de märken som anger det.",
          },
          {
            need: "Tystast inomhus",
            pick: "Panasonic Flagship HZ25ZKE",
            why: "18 dB(A) i tyst läge och 4,78 kW vid −15 °C.",
          },
          {
            need: "Vill ha en golvmodell",
            pick: "Daikin Perfera",
            why: "finns både väggmonterad och golvplacerad.",
          },
        ]}
        note="Urvalet bygger på tillverkarnas egna uppgifter, inte på våra tester. Rätt storlek och placering betyder mer för besparingen än märket."
      />

      <Callout title="Så har vi jämfört" tone="mint">
        <p>
          Vi har inte testat värmepumparna själva. Siffrorna kommer från tillverkarnas svenska produktsidor och
          produktblad i december 2026, som vi länkar till under Källor. Vi jämför storlek 25, alltså cirka 2,5 kW
          kyleffekt och 3,2 kW nominell värmeeffekt. Tillverkarna mäter inte alltid på samma sätt – Panasonic anger
          till exempel effekten i ett kraftfullt läge – så se små skillnader som ungefärliga.
        </p>
      </Callout>

      <h2>Fyra luftvärmepumpar sida vid sida</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Modell (storlek 25)</th>
              <th>SCOP</th>
              <th>SCOP kallt klimat</th>
              <th>Max värme vid −15 °C</th>
              <th>Lägsta drifttemp.</th>
              <th>Ljud inne, lägst</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Mitsubishi Electric Hero 2.0</td>
              <td>5,2</td>
              <td>4,0</td>
              <td>3,2 kW</td>
              <td>−35 °C</td>
              <td>19 dB(A)</td>
            </tr>
            <tr>
              <td>Panasonic Flagship HZ25ZKE</td>
              <td>5,30</td>
              <td>Anges inte på produktsidan</td>
              <td>4,78 kW</td>
              <td>−25 °C</td>
              <td>18 dB(A)</td>
            </tr>
            <tr>
              <td>Toshiba Daiseikai 10</td>
              <td>5,5</td>
              <td>4,6</td>
              <td>4,9 kW</td>
              <td>−30 °C</td>
              <td>19 dB(A)</td>
            </tr>
            <tr>
              <td>Daikin Perfera (vägg)</td>
              <td>Upp till A+++</td>
              <td>Anges inte på produktsidan</td>
              <td>Anges inte på produktsidan</td>
              <td>−30 °C med utedelen Nepura</td>
              <td>19 dB(A)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        <strong>SCOP</strong> är årsverkningsgraden: hur många kWh värme pumpen ger per kWh el över en hel säsong.
        Det vanliga värdet gäller ett genomsnittligt europeiskt klimat. <strong>SCOP för kallt klimat</strong> mäts
        mot Helsingfors och ligger närmare en svensk vinter – det är den siffran du ska jämföra om tillverkaren anger
        den. Alla fyra har wifi eller app för styrning från mobilen.
      </p>

      <h2>Mitsubishi Electric Hero 2.0</h2>
      <p>
        Hero är en av de vanligaste luftvärmepumparna i Sverige – Mitsubishi Electric anger 400 000 sålda exemplar.
        Storlek 25 har SCOP 5,2 och 4,0 i kallt klimat. Tekniken Hyper Heating ger enligt tillverkaren full nominell
        effekt, 3,2 kW, ner till −15 °C, och pumpen är garanterad att gå ner till −35 °C. Den har inbyggt wifi med
        appen MELCloud, en närvarosensor som sänker två grader när ingen är i rummet och ett nattläge som sänker
        ljudet från utedelen. Mitsubishi lämnar fem års garanti.
      </p>
      <p>
        <strong>Passar dig som</strong> bor där vintrarna är riktigt kalla och vill ha en pump som fortsätter att
        gå när det är som kallast.
      </p>

      <h2>Panasonic Flagship HZ25ZKE</h2>
      <p>
        Panasonics Flagship har SCOP 5,30 och anger mycket värmeeffekt för storleken: 4,78 kW vid −15 °C och
        3,60 kW vid −25 °C, mätt i kraftfullt läge med avfrostning inräknad. Lägsta drifttemperatur för värme är
        −25 °C. I tyst läge är innedelen nere på 18 dB(A). Wifi är inbyggt och pumpen styrs med appen Comfort Cloud,
        som också fungerar med Google Assistant och Amazon Alexa. Panasonic anger inte SCOP för kallt klimat på den
        svenska produktsidan – be återförsäljaren om energimärkningen för kallt klimat.
      </p>
      <p>
        <strong>Passar dig som</strong> vill ha mycket värme ur en liten innedel och har den i ett sovrum eller en
        tyst del av huset.
      </p>

      <h2>Toshiba Daiseikai 10</h2>
      <p>
        Daiseikai 10 har högst SCOP i jämförelsen: 5,5 i genomsnittligt klimat och 4,6 i kallt klimat för storlek
        25. Toshiba anger 4,9 kW vid −15 °C, 3,9 kW vid −25 °C och 2,9 kW vid −30 °C, som är lägsta drifttemperatur.
        Innedelen finns i vitt eller med träfront. Wifi ingår och pumpen styrs med appen Home AC Control. Toshibas
        rekommenderade pris är 29 500 kronor för storlek 25 i vitt, exklusive installation.
      </p>
      <p>
        <strong>Passar dig som</strong> vill få ut så mycket värme som möjligt ur en pump i standardstorlek och
        bryr dig om effektiviteten i kallt klimat.
      </p>

      <h2>Daikin Perfera</h2>
      <p>
        Perfera finns både som väggmodell och golvmodell. Daikin anger upp till A+++ i energiklass, 19 dB(A) i tyst
        läge och värme ner till −30 °C när den kombineras med utedelen Nepura. Pumpen styrs i appen Onecta. Daikins
        svenska sida anger inte SCOP för kallt klimat eller effekten vid −15 °C, så be återförsäljaren om
        produktbladet för exakt den kombination av inne- och utedel som offerten gäller.
      </p>
      <p>
        <strong>Passar dig som</strong> vill ha innedelen nere vid golvet, till exempel under ett fönster, där
        värmen sprids som från ett element.
      </p>

      <h2>Vilken ska du välja?</h2>
      <ul>
        <li>
          <strong>Norrland och kallt inland:</strong> titta på lägsta drifttemperatur och effekt vid −20 till −25 °C.
          Mitsubishi och Toshiba anger mest om det.
        </li>
        <li>
          <strong>Södra och mellersta Sverige:</strong> jämför SCOP för kallt klimat och ljudnivå. Skillnaderna
          mellan märkena är små – välj den installatör du litar mest på.
        </li>
        <li>
          <strong>Planlösningen avgör:</strong> en luftvärmepump värmer bäst det rum den sitter i och rum med öppna
          dörrar intill. I ett hus med många små rum täcker den bara en del av värmebehovet, oavsett märke.
        </li>
      </ul>

      <Callout title="Räkneexempel: vad gör SCOP för skillnad?" tone="butter">
        <p>
          Antag att pumpen tar över 6 000 kWh av husets värmebehov, som annars skulle ha kommit från elelement. Med
          SCOP 4,0 drar pumpen 6 000 / 4,0 = 1 500 kWh. Du sparar då 4 500 kWh, eller 9 000 kronor med ett elpris på
          2 kr/kWh allt inräknat. Med SCOP 4,6 drar den i stället cirka 1 300 kWh – ytterligare runt 200 kWh eller
          400 kronor om året. Värmebehovet och elpriset är antaganden. Skillnaden mellan att ha en värmepump och inte
          är alltså mycket större än skillnaden mellan märkena. Prova med dina egna siffror i{" "}
          <Link href="/kalkylator">kalkylatorn</Link>.
        </p>
      </Callout>

      <h2>Styr pumpen efter elpriset</h2>
      <p>
        Ingen av pumparna styr sig själv efter elpriset per kvart. Med tillverkarens app kan du sätta scheman, och
        med en smart IR-styrning kan du låta pumpen sänka ett par grader under de dyraste timmarna.{" "}
        <Link href="/tester/sensibo-sky">Vi har testat Sensibo Sky</Link>. Läs också om{" "}
        <Link href="/guider/installningar-luftvarmepump-mitsubishi-panasonic-daikin">rätt inställningar för
        Mitsubishi, Panasonic och Daikin</Link> och om{" "}
        <Link href="/guider/luft-luft-varmepump-pa-vintern">luftvärmepumpen på vintern</Link>.
      </p>
      <Products ids={["sensibo-sky", "sensibo-air"]} />

      <h2>Installation och ROT-avdrag</h2>
      <p>
        En luftvärmepump innehåller köldmedium och ska enligt EU:s F-gasförordning installeras av ett certifierat
        kylföretag. Elanslutningen ska göras av ett registrerat elinstallationsföretag. Du kan få ROT-avdrag för
        arbetskostnaden, men inte för själva pumpen – kontrollera aktuell procentsats hos Skatteverket. Be om
        hembesök innan du bestämmer dig: placeringen av inne- och utedel avgör hur väl värmen sprids och hur mycket
        utedelen hörs hos dig och grannarna.
      </p>

      <OffertBox kind="varmepump" />

      <h2>Källor</h2>
      <ul>
        <li>
          Mitsubishi Electric: <a href="https://mitsubishielectric.se/produkter/villa/luft-luft/hero">HERO luftvärmepump</a>
        </li>
        <li>
          Panasonic:{" "}
          <a href="https://www.aircon.panasonic.eu/SE_sv/model/cs-hz25zke-cu-hz25zke/">HZ25ZKE Flaggskepp Inverter+</a>
        </li>
        <li>
          Toshiba: <a href="https://www.xn--toshiba-vrmepumpar-ttb.se/produkter/luft-luftvarmepumpar/daiseikai-10/">Daiseikai 10</a>{" "}
          och{" "}
          <a href="https://www.xn--toshiba-vrmepumpar-ttb.se/media/25qgnilt/broschyr-daiseikai-10_digital.pdf">produktblad Daiseikai 10</a>
        </li>
        <li>
          Daikin:{" "}
          <a href="https://www.daikin.se/sv_se/privatkund/products-and-advice/product-categories/v%C3%A4rmepumpar/luftv%C3%A4rmepump/perfera-vaeggmonterad.html">
            Perfera väggmonterad
          </a>{" "}
          och{" "}
          <a href="https://www.daikin.se/sv_se/privatkund/products-and-advice/product-categories/v%C3%A4rmepumpar/luftv%C3%A4rmepump/perfera-vaggmonterad-nepura.html">
            Perfera med Nepura
          </a>
        </li>
        <li>
          Skatteverket:{" "}
          <a href="https://www.skatteverket.se/privat/fastigheterochbostad/rotochrutarbete.4.2e56d4ba1202f95012080002966.html">
            Rot- och rutarbete
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Vilken luftvärmepump är bäst i test?",
            a: "Vi har inte testat pumparna själva. Enligt tillverkarnas uppgifter har Toshiba Daiseikai 10 högst SCOP i kallt klimat och Mitsubishi Hero 2.0 lägst garanterade drifttemperatur. Placering och storlek betyder ofta mer än märket.",
          },
          {
            q: "Vilken storlek behöver jag?",
            a: "Storlek 25 eller 35 räcker för de flesta öppna bottenplan i en villa. En större pump i ett litet utrymme går mer i korta intervaller. Låt installatören räkna på ditt hus.",
          },
          {
            q: "Fungerar en luftvärmepump när det är −25 °C?",
            a: "Ja, men effekten och verkningsgraden sjunker när det blir kallare. Jämför effekten vid låga temperaturer och lägsta drifttemperatur, och räkna med att du behöver annan värme som komplement de kallaste dagarna.",
          },
        ]}
      />
    </ArticlePage>
  );
}
