import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("installningar-luftvarmepump-mitsubishi-panasonic-daikin");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>De flesta luft-luftvärmepumpar har samma grundinställningar: värmeläge, temperatur, fläkt och några
        specialknappar.</strong> Men knapparna heter olika hos Mitsubishi Electric, Panasonic och Daikin, och de gör inte
        alltid det man tror. Här går vi igenom vad tillverkarnas egna bruksanvisningar säger om knapparna som påverkar
        elförbrukningen. Läs först de allmänna råden i{" "}
        <Link href="/guider/luft-luft-varmepump-pa-vintern">Så får du ut mest av luftvärmepumpen i vinter</Link>.
      </p>
      <Callout title="Kontrollera din modell" tone="clay">
        <p>
          Uppgifterna nedan kommer från bruksanvisningarna för en eller ett par modellserier per märke (se källorna). Andra
          modeller och nyare fjärrkontroller kan ha andra namn, gränser och funktioner. Sök upp manualen för exakt din
          modell – modellnumret står på en etikett på inomhusdelen.
        </p>
      </Callout>

      <h2>Det som gäller alla tre</h2>
      <ul>
        <li>
          <strong>20–24 grader i värmeläge.</strong> Både Panasonic och Daikin anger 20–24 °C som det rekommenderade
          intervallet för uppvärmning om du vill spara energi.
        </li>
        <li>
          <strong>Välj värmeläge.</strong> I autoläge byter pumpen själv mellan värme och kyla. Panasonics manual
          beskriver till exempel att enheten väljer läge på nytt var 30:e minut.
        </li>
        <li>
          <strong>Avfrostning är normalt.</strong> När utedelen frostar av kommer ingen varm luft ut en stund. Det är inget
          fel.
        </li>
        <li>
          <strong>Rena filter.</strong> Både Panasonic och Mitsubishi anger att luftfiltret ska rengöras varannan vecka
          (var 14:e dag).
        </li>
      </ul>

      <h2>Mitsubishi Electric</h2>
      <p>Uppgifterna gäller bruksanvisningen för MSZ-LN (ofta såld som Hero).</p>
      <ul>
        <li>
          <strong>i-save-knappen</strong> hämtar en förinställd inställning med ett tryck, och ett tryck till tar dig
          tillbaka till den förra. Den kan användas för att snabbt växla till en lägre temperatur när ingen är hemma.
          Vilka temperaturer du kan spara beror på modell – se manualen.
        </li>
        <li>
          <strong>NIGHT MODE</strong> dämpar lamporna, stänger av pipljudet och begränsar ljudnivån från utedelen. Den är
          till för komfort, inte en sparfunktion.
        </li>
        <li>
          <strong>ECONO COOL</strong> gäller kyla, inte värme.
        </li>
        <li>
          <strong>POWERFUL</strong> kör hårt en kort stund för att snabbt nå temperaturen – använd den sparsamt.
        </li>
        <li>
          <strong>Hur kallt den klarar</strong> beror på vilken utedel den sitter ihop med. I manualen anges gränsen för
          uppvärmning till −15 °C eller −25 °C ute beroende på utedel.
        </li>
        <li>
          <strong>Appen</strong> heter MELCloud och kräver en wifi-adapter.
        </li>
      </ul>

      <h2>Panasonic</h2>
      <p>Uppgifterna gäller den svenska bruksanvisningen för CS-HE9JKE och CS-HE12JKE.</p>
      <ul>
        <li>
          <strong>+8/10 °C HEAT (underhållsvärme)</strong> håller inomhustemperaturen på 8 eller 10 °C. Använd den i
          fritidshuset eller när du reser bort. Enligt manualen klarar läget utetemperaturer ner till −15 °C på den här
          modellen.
        </li>
        <li>
          <strong>Temperatur</strong> ställs annars in mellan 16 och 30 °C. Rekommenderat för värme är 20–24 °C.
        </li>
        <li>
          <strong>QUIET</strong> sänker ljudet från luftflödet. <strong>POWERFUL</strong> tar dig snabbt till önskad
          temperatur.
        </li>
        <li>
          <strong>ON-timern</strong> kan starta enheten upp till 35 minuter före inställd tid så att rummet är varmt när
          du vill.
        </li>
        <li>
          <strong>Filter:</strong> luftfiltret var 14:e dag. Ska pumpen stå oanvänd länge rekommenderar Panasonic att du
          kör värmeläget i 2–3 timmar först, för att torka ur fukt.
        </li>
      </ul>

      <h2>Daikin</h2>
      <p>Uppgifterna gäller referenshandboken för FTXTA30C2V1B (Stylish).</p>
      <ul>
        <li>
          <strong>Econo</strong> begränsar utedelens maximala effekt genom att sänka kompressorns varvtal. Daikin skriver
          att den är till för när du inte vill att säkringen ska lösa ut, och att den inte sänker förbrukningen
          ytterligare om den redan är låg. Den är alltså ingen trollknapp för lägre elräkning – men den kan hjälpa om du
          vill hålla nere effekttoppar.{" "}
          <Link href="/guider/effektavgift">Läs om effektavgift</Link>.
        </li>
        <li>
          <strong>Intelligent eye</strong> sänker temperaturen 2 °C vid uppvärmning om ingen rörelse har märkts i rummet
          på 20 minuter. Bra i rum som ofta står tomma.
        </li>
        <li>
          <strong>Temperatur</strong> kan ställas in mellan 10 och 32 °C på fjärrkontrollen, men det finns gränser per
          läge – läs manualen för din modell.
        </li>
        <li>
          <strong>Veckotimer</strong> sparar upp till fyra inställningar per veckodag, till exempel lägre temperatur
          dagtid på vardagar.
        </li>
        <li>
          <strong>Stäng inte av strömmen i onödan.</strong> Daikin skriver att enheten alltid drar ström när
          huvudströmbrytaren är på, men också att strömmen ska slås på sex timmar innan den startas igen efter ett längre
          uppehåll.
        </li>
        <li>
          <strong>Appen</strong> heter Onecta.
        </li>
      </ul>

      <h2>Styr efter elpriset</h2>
      <p>
        Ingen av fjärrkontrollerna känner till elpriset. Med tillverkarens app kan du sätta scheman, och med en smart
        IR-styrning kan du låta pumpen sänka några grader under de dyraste timmarna.{" "}
        <Link href="/tester/sensibo-sky">Vi har testat Sensibo Sky</Link>, som styr de flesta luftvärmepumpar via
        fjärrkontrollens signaler.
      </p>

      <p>
        Inställningarna hjälper bara om luften kommer fram. Se också till att{" "}
        <Link href="/guider/rengora-luftvarmepump">rengöra luftvärmepumpens filter</Link> regelbundet.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Mitsubishi Electric:{" "}
          <a href="https://www.climatic83.com/telecommande/mitsubishi/manuel-MSZ-LN-mitsubishi-electric.pdf">
            Bruksanvisning MSZ-LN
          </a>{" "}
          (flerspråkig, svenska ingår)
        </li>
        <li>
          Panasonic:{" "}
          <a href="https://tda.panasonic-europe-service.com/docs/2z69654c9az3z2a004z6573z706466z21z1cfe1881a955adc4577596328d3b5f816bc855cc/tsn2/data/EU/CSHE9JKE/OI/812470/F566886_SE.pdf">
            Bruksanvisning CS-HE9JKE/CS-HE12JKE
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
            q: "Vilken temperatur ska luftvärmepumpen stå på i vinter?",
            a: "Panasonic och Daikin rekommenderar 20–24 °C i värmeläge för att spara energi. Välj värmeläge i stället för auto.",
          },
          {
            q: "Sparar Econo-knappen på Daikin el?",
            a: "Den begränsar den maximala effekten, men enligt Daikin sänker den inte förbrukningen ytterligare om den redan är låg. Den är mest användbar för att undvika att säkringen löser ut.",
          },
          {
            q: "Vad betyder +8/10 °C på Panasonic?",
            a: "Det är underhållsvärme som håller inomhustemperaturen på 8 eller 10 °C, till exempel i ett fritidshus eller när du är bortrest.",
          },
        ]}
      />
    </ArticlePage>
  );
}
