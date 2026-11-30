import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("sno-pa-solceller");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          För de flesta villaägare lönar det sig inte att ta bort snö från solcellerna mitt i vintern – solen ger så
          lite el i december och januari att det sällan är värt risken.
        </strong>{" "}
        Det kan däremot vara värt det en solig dag i februari eller mars, när solen står högre men snön ligger kvar. Här
        är siffrorna, och hur du gör om du ändå vill ta bort snön.
      </p>

      <h2>Hur mycket el ger solcellerna på vintern?</h2>
      <p>
        Väldigt lite. Vi har räknat med EU:s beräkningsverktyg PVGIS på en anläggning på 10 kW som lutar 35 grader och
        vetter mot söder. Så här stor del av årets el kommer de mörkaste månaderna:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Månad</th>
              <th>Malmö</th>
              <th>Stockholm</th>
              <th>Umeå</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>November</td>
              <td>294 kWh (2,7 %)</td>
              <td>214 kWh (2,2 %)</td>
              <td>108 kWh (1,2 %)</td>
            </tr>
            <tr>
              <td>December</td>
              <td>169 kWh (1,6 %)</td>
              <td>115 kWh (1,2 %)</td>
              <td>19 kWh (0,2 %)</td>
            </tr>
            <tr>
              <td>Januari</td>
              <td>239 kWh (2,2 %)</td>
              <td>170 kWh (1,7 %)</td>
              <td>68 kWh (0,7 %)</td>
            </tr>
            <tr>
              <td>Februari</td>
              <td>434 kWh (4,0 %)</td>
              <td>389 kWh (4,0 %)</td>
              <td>315 kWh (3,4 %)</td>
            </tr>
            <tr>
              <td>Mars</td>
              <td>915 kWh (8,4 %)</td>
              <td>889 kWh (9,1 %)</td>
              <td>936 kWh (10,0 %)</td>
            </tr>
            <tr>
              <td>Hela året</td>
              <td>10 835 kWh</td>
              <td>9 812 kWh</td>
              <td>9 331 kWh</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Siffrorna gäller utan snö, och procenten anger månadens andel av hela årets produktion. December i Stockholm ger
        alltså runt 115 kWh på en hel månad. Även om snön skulle ta bort allt är det, med ett totalt elpris på 2 kronor
        per kWh, ungefär 230 kronor – för hela månaden.
      </p>

      <h2>Hur mycket el tar snön?</h2>
      <p>
        Energiforsk har mätt snöförluster på solceller på tak i norra Sverige, i Umeå, Örnsköldsvik och Bleka. Under
        en månad med snö kunde förlusten bli upp till 100 procent, men räknat på hela året landade förlusten på{" "}
        <strong>1,6–3,7 procent</strong> den ena vintern och <strong>4,6–9,8 procent</strong> den andra, snörikare
        vintern. Det gällde låglutande tak, mellan 14 och 30 grader.
      </p>
      <p>
        Forskarnas modell visar också att månader med en medeltemperatur över ungefär 2,6 grader i stort sett är fria
        från snöförluster. I södra Sverige, där snön oftast smälter inom några dagar, blir förlusten därför betydligt
        mindre än i norr.
      </p>

      <h2>Därför glider snön av av sig själv</h2>
      <ul>
        <li>
          <strong>Lutning.</strong> Ju brantare tak, desto snabbare glider snön av. Energiforsk rekommenderar lutningar
          över 30–40 grader för att minska snöförlusterna i norr.
        </li>
        <li>
          <strong>Glaset är halt.</strong> Panelerna har en slät glasyta, och så fort solen värmer lite börjar snön
          släppa.
        </li>
        <li>
          <strong>Ljuset tränger igenom.</strong> Ett tunt lager snö släpper igenom en del ljus, så panelen kan producera
          lite el även innan snön har glidit av.
        </li>
        <li>
          <strong>Fri kant nedtill.</strong> Snön behöver någonstans att glida. Sitter panelerna långt ner mot
          takfoten, eller finns det snörasskydd precis under, blir snön ofta liggande.
        </li>
      </ul>

      <h2>När kan det löna sig att ta bort snön?</h2>
      <ul>
        <li>
          <strong>Februari och mars.</strong> Då ger en solig vecka mycket mer el än hela december. Ligger snön kvar på
          panelerna efter ett snöfall i mars kan det vara värt att hjälpa den på traven.
        </li>
        <li>
          <strong>Låglutande tak.</strong> På ett tak som lutar under 20 grader kan snön ligga kvar i veckor.
        </li>
        <li>
          <strong>Du når panelerna från marken.</strong> Till exempel solceller på ett garage, ett carport-tak eller
          markmonterade paneler.
        </li>
        <li>
          <strong>Du har batteri eller elbil.</strong> Varje kWh du använder själv är värd hela elpriset med nätavgift
          och skatt, och på vintern använder du nästan allt själv.{" "}
          <Link href="/guider/solceller-och-batteri">Så får du ut mest av solelen</Link>.
        </li>
      </ul>

      <Callout title="Klättra aldrig upp på ett snöigt tak" tone="clay">
        <p>
          Ett tak med snö och is är halt, och några kronors el är aldrig värt ett fall. Använd en snöraka med långt
          skaft från marken, eller låt snön ligga. Boverket påpekar dessutom att ett tak som är rätt byggt och
          underhållet klarar den snölast som kan väntas – du behöver inte skotta taket för att det ska hålla.
        </p>
      </Callout>

      <h2>Så tar du bort snön utan att skada panelerna</h2>
      <ol>
        <li>
          <strong>Använd en mjuk snöraka.</strong> Välj en raka med blad av skumgummi eller mjuk plast och ett
          teleskopskaft. Aldrig metall, hårda kanter eller en vanlig snöskyffel – repor i glaset ger sämre produktion
          för alltid.
        </li>
        <li>
          <strong>Dra, skrapa inte.</strong> Dra ner snön försiktigt. Lämna gärna ett tunt lager – solen tar resten.
        </li>
        <li>
          <strong>Låt isen vara.</strong> Is som sitter fast ska du inte hacka bort. Den släpper av sig själv.
        </li>
        <li>
          <strong>Inget varmvatten, salt eller avisningsmedel.</strong> Det kan skada glaset, ramen och
          infästningarna.
        </li>
        <li>
          <strong>Tänk på var snön hamnar.</strong> Snön från panelerna rasar ner på marken under – se till att ingen
          står där och att den inte blockerar en dörr eller gång.
        </li>
        <li>
          <strong>Läs garantivillkoren.</strong> Tillverkarens installations- och skötselmanual säger vad som är
          tillåtet. Är du osäker, fråga installatören.
        </li>
      </ol>

      <h2>Det smartare alternativet: planera för snön</h2>
      <p>
        Ska du skaffa solceller kan du minska snöförlusterna redan när anläggningen planeras: brantare lutning, en fri
        zon nedanför panelerna där snön kan glida av, och liggande panelmontering, som Energiforsk rekommenderar för
        norra Sverige. Har du redan solceller är det oftast bäst att låta naturen sköta snön och i stället se till att
        använda så mycket som möjligt av solelen när den väl kommer.{" "}
        <Link href="/guider/flytta-elforbrukningen-till-billiga-timmar">Så flyttar du förbrukningen till rätt tid</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Energiforsk:{" "}
          <a href="https://energiforsk.se/media/23398/resultatblad_sno-pa-verkan-pa-solelproduktion.pdf">
            Snöns påverkan på solelproduktion
          </a>{" "}
          (rapport 2017:382, resultatblad)
        </li>
        <li>
          EU-kommissionens Joint Research Centre:{" "}
          <a href="https://re.jrc.ec.europa.eu/pvg_tools/en/">PVGIS – beräkning av solcellsproduktion</a> (10 kW, 35°
          lutning, söderläge, 14 % systemförluster)
        </li>
        <li>
          Boverket:{" "}
          <a href="https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/barformaga-stadga-bestandighet/laster/snolaster/">
            Snölaster
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Producerar solceller el när det ligger snö på dem?",
            a: "Lite, om snölagret är tunt, eftersom en del ljus tränger igenom. Ett tjockt lager stoppar i stort sett all produktion tills snön glider av eller smälter.",
          },
          {
            q: "Klarar solcellerna tyngden av snön?",
            a: "Paneler och infästningar är byggda för att klara snölast, och tillverkaren anger hur mycket. Taket ska enligt Boverkets regler klara den snölast som kan väntas där huset står. Är du osäker på ditt tak, fråga installatören eller en konstruktör.",
          },
          {
            q: "Kan jag spola av snön med vatten?",
            a: "Nej. Vatten fryser till is på panelerna och i infästningarna, och varmt vatten på kallt glas kan skada det. Låt snön glida av eller använd en mjuk snöraka.",
          },
          {
            q: "Finns det paneler eller system som smälter snön själva?",
            a: "Det finns lösningar som värmer panelerna, men värmen kostar el. Jämför den kostnaden med hur lite solcellerna producerar på vintern – brant lutning och fri plats nedanför panelerna är oftast det enklaste sättet att få bort snön.",
          },
        ]}
      />
    </ArticlePage>
  );
}
