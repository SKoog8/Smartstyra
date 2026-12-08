import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("sankt-elskatt-norra-sverige");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>Bor du i vissa kommuner i norra Sverige betalar du lägre elskatt.</strong> Hushåll och företag inom
        tjänstesektorn där får skattebefrielse med 9,6 öre per förbrukad kilowattimme, enligt Skatteverket. Avdraget kallas
        ofta norrlandsavdraget, och du behöver inte göra något själv för att få det.
      </p>

      <h2>Vilka kommuner får lägre elskatt?</h2>
      <p>Enligt Skatteverket gäller avdraget i de här kommunerna:</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Län</th>
              <th>Kommuner</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Norrbottens län</td><td>Samtliga kommuner</td></tr>
            <tr><td>Västerbottens län</td><td>Samtliga kommuner</td></tr>
            <tr><td>Jämtlands län</td><td>Samtliga kommuner</td></tr>
            <tr><td>Västernorrlands län</td><td>Sollefteå, Ånge, Örnsköldsvik</td></tr>
            <tr><td>Gävleborgs län</td><td>Ljusdal</td></tr>
            <tr><td>Dalarnas län</td><td>Malung-Sälen, Mora, Orsa, Älvdalen</td></tr>
            <tr><td>Värmlands län</td><td>Torsby</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Observera att det är kommunen som avgör, inte elområdet. Sundsvall och Härnösand ligger till exempel i
        Västernorrland men finns inte med i listan.
      </p>

      <h2>Hur mycket lägre blir skatten?</h2>
      <p>
        Energiskatten är 36,0 öre per kWh utan moms 2026. Med avdraget på 9,6 öre blir den 26,4 öre, eller 33,0 öre med
        moms. Kontrollera hos Skatteverket om avdragets storlek ändras när den vanliga skatten räknas om till 2027.{" "}
        <Link href="/guider/elskatt-2026-2027">Elskatten 2026 och 2027</Link>.
      </p>
      <Callout title="Räkneexempel: elvärmd villa i Norrland" tone="butter">
        <p>
          Antag att huset använder 25 000 kWh om året. Avdraget blir 25 000 × 0,096 kr = 2 400 kr utan moms, eller 3 000
          kr med moms, jämfört med samma hus i en kommun utan avdrag. Förbrukningen är ett antagande.
        </p>
      </Callout>

      <h2>Hur får jag avdraget?</h2>
      <p>
        Avdraget görs av den som deklarerar skatten på el – i praktiken ditt elnätsföretag. Skatteverket skriver att
        skattebefrielsen fås genom att den som överför el till hushåll och företag inom tjänstesektorn gör avdraget i sin
        deklaration. Du som privatperson behöver alltså inte ansöka. Kontrollera att energiskatten på din elnätsfaktura
        är den lägre nivån om du bor i någon av kommunerna.
      </p>

      <h2>Vem får inte avdraget?</h2>
      <p>
        Enligt Skatteverket gäller skattebefrielsen inte el som används i industriell verksamhet, i yrkesmässigt
        jordbruk, skogsbruk eller vattenbruk, till landström eller till tåg och andra spårbundna transportmedel. För
        företag räknas avdraget som statligt stöd, och företaget måste uppfylla EU:s villkor för det.
      </p>

      <h2>Lägre skatt – men dyrt i kyla ändå</h2>
      <p>
        I norra Sverige är vintrarna längre och elvärmen går mer. Det som sänker räkningen mest är fortfarande att
        använda mindre el till uppvärmning.{" "}
        <Link href="/guider/stall-in-varmekurvan-nibe">Ställ in värmekurvan rätt</Link> och{" "}
        <Link href="/guider/luft-luft-varmepump-pa-vintern">få ut mer av luftvärmepumpen</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Skatteverket:{" "}
          <a href="https://www.skatteverket.se/foretag/skatterochavdrag/punktskatter/energiskatter/skattpael">
            Skatt på el – Avdrag för förbrukning av el i vissa delar av norra Sverige
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Vilka kommuner har lägre elskatt?",
            a: "Alla kommuner i Norrbottens, Västerbottens och Jämtlands län, samt Sollefteå, Ånge, Örnsköldsvik, Ljusdal, Malung-Sälen, Mora, Orsa, Älvdalen och Torsby.",
          },
          {
            q: "Hur mycket lägre är elskatten i Norrland?",
            a: "Avdraget är 9,6 öre per kWh utan moms. 2026 blir skatten då 26,4 öre per kWh, eller 33 öre med moms.",
          },
          {
            q: "Måste jag ansöka om norrlandsavdraget?",
            a: "Nej. Elnätsföretaget gör avdraget i sin skattedeklaration, och det syns som lägre energiskatt på din faktura.",
          },
        ]}
      />
    </ArticlePage>
  );
}
