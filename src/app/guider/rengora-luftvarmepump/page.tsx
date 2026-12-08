import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("rengora-luftvarmepump");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>Ett igensatt filter gör att luftvärmepumpen får jobba hårdare för samma värme.</strong> Boverket råder dig
        att rengöra filtren på inomhusdelen ungefär var tredje vecka, och flera tillverkare skriver varannan vecka. Det tar
        några minuter och är det enklaste du kan göra för att pumpen ska gå effektivt i vinter.
      </p>

      <h2>Hur ofta ska filtret rengöras?</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Källa</th>
              <th>Luftfilter</th>
              <th>Övriga filter</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Boverket (allmänt)</td><td>Cirka var tredje vecka</td><td>–</td></tr>
            <tr><td>Panasonic CS-HE</td><td>Var 14:e dag</td><td>Alleru-buster-filtret var 6:e månad, byts vart 3:e år</td></tr>
            <tr><td>Mitsubishi MSZ-LN</td><td>Varannan vecka</td><td>Luftrenings- och deodorantfilter var 3:e månad</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Följ manualen för din modell. Har du husdjur eller mycket damm kan det behövas oftare.
      </p>

      <h2>Så rengör du luftfiltret</h2>
      <ol>
        <li>
          <strong>Stäng av pumpen</strong> och bryt strömmen enligt manualen. Panasonic skriver att strömmen ska slås ifrån
          före rengöring.
        </li>
        <li>
          <strong>Öppna frontpanelen</strong> och dra ut filtren.
        </li>
        <li>
          <strong>Dammsug eller skölj.</strong> Boverket påpekar att vissa filter sköljs och andra dammsugs – manualen säger
          vilket. Daikin skriver att filtren kan rengöras med vatten eller dammsugas, och att de kan blötläggas i ljummet
          vatten om dammet sitter hårt. Mitsubishi anger att vattnet inte ska vara varmare än 50 °C.
        </li>
        <li>
          <strong>Låt torka i skugga.</strong> Både Panasonic, Daikin och Mitsubishi skriver att filtren ska torka i
          skugga, inte i direkt solljus eller nära värme.
        </li>
        <li>
          <strong>Sätt tillbaka filtren</strong> innan du startar pumpen igen.
        </li>
      </ol>
      <Callout title="Rör inte lamellerna" tone="clay">
        <p>
          Panasonic varnar för att röra aluminiumflänsarna (lamellerna) bakom filtret, eftersom de är vassa. Tvätta inte
          enheten med vatten, och använd inte bensol, thinner eller skurpulver, enligt Panasonic. Inre delar som värmeväxlare och fläkt ska
          rengöras av en auktoriserad återförsäljare eller servicefirma.
        </p>
      </Callout>

      <h2>Innedelen och utedelen</h2>
      <ul>
        <li>
          <strong>Innedelen:</strong> torka av höljet med en torr, mjuk trasa, skriver Panasonic.
        </li>
        <li>
          <strong>Utedelen:</strong> håll fram- och baksidan fri från löv och snö och se till att det inte byggs upp is
          under den, enligt Boverket. Spola inte av den – Daikin varnar för det.{" "}
          <Link href="/guider/avfrostning-varmepump">Läs om avfrostning och is</Link>.
        </li>
      </ul>

      <h2>Ska pumpen stå oanvänd en längre tid?</h2>
      <p>
        Panasonic rekommenderar att du kör värmeläget i 2–3 timmar innan du stänger av för en längre period, så att fukt
        försvinner och mögel inte bildas. Daikin påpekar att enheten drar ström när huvudströmbrytaren är på, men också att
        strömmen ska slås på sex timmar innan enheten startas igen.
      </p>

      <h2>Mer om luftvärmepumpen</h2>
      <ul>
        <li>
          <Link href="/guider/luft-luft-varmepump-pa-vintern">Så får du ut mest av luftvärmepumpen i vinter</Link>
        </li>
        <li>
          <Link href="/guider/installningar-luftvarmepump-mitsubishi-panasonic-daikin">
            Rätt inställningar på Mitsubishi, Panasonic och Daikin
          </Link>
        </li>
      </ul>

      <h2>Källor</h2>
      <ul>
        <li>
          Boverket:{" "}
          <a href="https://www.boverket.se/sv/energiguiden/energirenovera-smahus/5.valja_atgarder/luftvarmepump/">
            Luftvärmepump
          </a>
        </li>
        <li>
          Panasonic:{" "}
          <a href="https://tda.panasonic-europe-service.com/docs/2z69654c9az3z2a004z6573z706466z21z1cfe1881a955adc4577596328d3b5f816bc855cc/tsn2/data/EU/CSHE9JKE/OI/812470/F566886_SE.pdf">
            Bruksanvisning CS-HE9JKE/CS-HE12JKE
          </a>
        </li>
        <li>
          Mitsubishi Electric:{" "}
          <a href="https://www.climatic83.com/telecommande/mitsubishi/manuel-MSZ-LN-mitsubishi-electric.pdf">
            Bruksanvisning MSZ-LN
          </a>
        </li>
        <li>
          Daikin:{" "}
          <a href="https://static.elongroup.se/Document/Article/590249/manual-klimatprodukter-daikin-ftxta30c2v1bwrxta30c2v1b.pdf">
            Användarens referenshandbok FTXTA30C2V1B
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur ofta ska man rengöra filtret i luftvärmepumpen?",
            a: "Boverket säger cirka var tredje vecka. Panasonic och Mitsubishi skriver varannan vecka för sina modeller. Följ manualen för din pump.",
          },
          {
            q: "Kan man tvätta filtret i luftvärmepumpen?",
            a: "Många filter kan sköljas i ljummet vatten eller dammsugas. Låt dem torka i skugga innan du sätter tillbaka dem.",
          },
          {
            q: "Ska utedelen rengöras?",
            a: "Håll den fri från löv, snö och is. Spola den inte. Invändig rengöring av värmeväxlare och fläkt ska göras av en servicefirma.",
          },
        ]}
      />
    </ArticlePage>
  );
}
