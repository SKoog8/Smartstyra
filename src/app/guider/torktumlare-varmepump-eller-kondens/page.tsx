import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("torktumlare-varmepump-eller-kondens");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          En värmepumpstorktumlare är en torktumlare som återanvänder värmen i torkluften med en liten värmepump, i
          stället för att hela tiden värma ny luft med ett elelement som en vanlig kondenstumlare gör.
        </strong>{" "}
        Det gör stor skillnad på elräkningen. Enligt EU-kommissionen drog en värmepumpstorktumlare i snitt 1,0 kWh per
        torkning år 2020, medan kondenstumlare och frånluftstumlare med elelement drog 2,7 kWh. Här går vi igenom vad
        det betyder i kronor, hur du läser energimärkningen och när det lönar sig att byta.
      </p>

      <h2>Kondens eller värmepump – vad är skillnaden?</h2>
      <p>
        Båda typerna blåser varm luft genom tvätten och tar hand om fukten i en behållare eller via ett avlopp. Skillnaden
        är hur luften värms och kyls:
      </p>
      <ul>
        <li>
          <strong>Kondenstumlaren</strong> värmer luften med ett elelement och kyler sedan bort fukten i en
          värmeväxlare. Enligt EU-kommissionen kräver kondenseringen extra energi.
        </li>
        <li>
          <strong>Värmepumpstorktumlaren</strong> tar tillvara värmen från den fuktiga luften och använder den igen.
          Därför behövs mycket mindre el för att få tvätten torr.
        </li>
      </ul>
      <p>
        Sedan den 1 juli 2025 gäller nya ekodesignkrav i EU. Enligt EU-kommissionen får bara torktumlare med
        värmepumpsteknik släppas ut på marknaden från det datumet. Exemplar som kom ut på marknaden tidigare omfattas av
        de äldre reglerna, så en kondenstumlare kan fortfarande dyka upp i butik eller begagnat. Kombinerade
        tvättmaskiner med tork räknas inte som torktumlare i reglerna, utan hör till tvättmaskinerna.
      </p>

      <h2>Vad kostar en torkning?</h2>
      <p>
        Räkna så här: kilowattimmar per torkning gånger ditt elpris. Elpriset ska vara det totala priset per kWh, med
        elhandel, nätavgift, energiskatt och moms.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Elpris</th>
              <th>Kondens (2,7 kWh)</th>
              <th>Värmepump (1,0 kWh)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>1,50 kr/kWh</td><td>4,05 kr</td><td>1,50 kr</td></tr>
            <tr><td>2,50 kr/kWh</td><td>6,75 kr</td><td>2,50 kr</td></tr>
            <tr><td>4,00 kr/kWh</td><td>10,80 kr</td><td>4,00 kr</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Siffrorna är EU-genomsnitt för maskiner i bruk 2020. Din egen maskin kan dra mer eller mindre beroende på
        ålder, program, hur full trumman är och hur blöt tvätten är när den kommer ur tvättmaskinen.
      </p>

      <h2>Så mycket sparar du på ett år</h2>
      <Callout title="Räkneexempel (med antaganden)">
        <p>
          Skillnaden är 2,7 − 1,0 = 1,7 kWh per torkning. Vi antar ett totalpris på 2,50 kronor per kWh.
        </p>
        <ul>
          <li>107 torkningar om året (EU-snittet enligt EU-kommissionen): 182 kWh, cirka 455 kr</li>
          <li>200 torkningar om året (en barnfamilj som torkar nästan varje dag, vårt antagande): 340 kWh, cirka 850 kr</li>
        </ul>
        <p>
          Jämför besparingen med prisskillnaden när du köper ny maskin. Torkar du sällan tar det lång tid att tjäna in en
          dyrare maskin – torkar du ofta går det betydligt fortare.
        </p>
      </Callout>
      <p>
        Vill du veta vad din nuvarande maskin drar kan du mäta en torkning med en smart kontakt med energimätning. Kolla
        först att kontakten klarar torktumlarens effekt – det står på typskylten. Hur du mäter står i{" "}
        <Link href="/guider/mat-din-elforbrukning">guiden om att mäta elförbrukningen</Link>.
      </p>

      <h2>Så läser du energimärkningen</h2>
      <p>
        Torktumlare har fått en ny energimärkning från den 1 juli 2025. Skalan går från A till G, och förbrukningen anges
        i kWh per 100 torkningar med eco-programmet. Dela med 100 så får du kWh per torkning. Etiketten visar också hur
        lång tid eco-programmet tar med full trumma, hur bra maskinen kondenserar fukten, ljudnivån och kapaciteten i
        kilo. Från 2027 tillkommer en klass för hur lätt maskinen är att reparera.
      </p>
      <p>
        På en äldre maskin med den gamla etiketten (A+++ till D) står förbrukningen i kWh per år, räknat på 160
        torkningar. Dela med 160 så kan du jämföra med en ny maskin. Den gamla och den nya skalan går inte att jämföra
        bokstav för bokstav.
      </p>

      <h2>Nackdelar med värmepumpstorktumlaren</h2>
      <ul>
        <li>
          <strong>Programtiden.</strong> Hur lång tid eco-programmet tar med full trumma står på etiketten. Jämför
          mellan modeller om det spelar roll för dig.
        </li>
        <li>
          <strong>Mer att rengöra.</strong> Rengör alla filter och delar så ofta som tillverkaren anger. Vissa modeller
          rengör kondensorn själva, andra inte.
        </li>
        <li>
          <strong>Rummet spelar roll.</strong> EU-kommissionen råder dig att se till att det är bra ventilation där
          maskinen står och att det inte blir för varmt. Ska den stå i ett kallt garage eller förråd: kontrollera i
          manualen vilken rumstemperatur tillverkaren anger.
        </li>
      </ul>

      <h2>Så drar torktumlaren mindre el</h2>
      <ul>
        <li>
          <strong>Centrifugera med högsta rekommenderade varvtal.</strong> Det är mycket billigare att slunga ut vatten
          i tvättmaskinen än att torka bort det med värme.
        </li>
        <li>
          <strong>Välj torrhetsgrad i stället för tid,</strong> till exempel skåptorrt. Då stannar maskinen när tvätten
          är torr och du slipper övertorka.
        </li>
        <li>
          <strong>Fyll maskinen lagom.</strong> Torka den mängd som maskinen är gjord för. Enligt EU-kommissionen är
          både överfull och halvtom trumma dåligt för energiförbrukningen.
        </li>
        <li>
          <strong>Häng tvätten när det går.</strong> Enligt Energimyndigheten drar torktumlaren två till tre gånger så
          mycket energi som tvättmaskinen.
        </li>
        <li>
          <strong>Kör när elen är billig.</strong> Har du ett avtal med pris per kvart eller timme kan du starta
          maskinen på natten eller mitt på dagen. Läs mer om{" "}
          <Link href="/guider/kvartspris">kvartspris</Link> och{" "}
          <Link href="/guider/flytta-elforbrukningen-till-billiga-timmar">hur du flyttar förbrukningen</Link>.
        </li>
      </ul>

      <h2>Lönar det sig att byta ut en fungerande kondenstumlare?</h2>
      <p>
        Det beror på hur mycket du torkar. EU-kommissionen skriver att det kan löna sig att byta en mycket gammal
        torktumlare långt innan den går sönder, och att de mest effektiva maskinerna kan minska förbrukningen med runt 60
        procent. Räkna med dina egna siffror: antal torkningar per år gånger 1,7 kWh gånger ditt elpris, och jämför med
        vad en ny maskin kostar. Samma resonemang som när du{" "}
        <Link href="/guider/byta-gammal-frys-eller-kyl">funderar på att byta en gammal frys</Link>. Se också{" "}
        <Link href="/guider/vad-kostar-en-dusch-och-en-tvatt">vad en dusch och en tvätt kostar</Link>, eller prova{" "}
        <Link href="/kalkylator">kalkylatorn</Link> för att se hur hushållets el fördelar sig.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          EU-kommissionen:{" "}
          <a href="https://energy-efficient-products.ec.europa.eu/product-list/tumble-dryers_en">Tumble Dryers</a>
        </li>
        <li>
          EU-kommissionen:{" "}
          <a href="https://energy.ec.europa.eu/news/commission-announces-new-ecodesign-and-energy-labelling-rules-household-tumble-dryers-2023-11-22_en">
            Commission announces new ecodesign and energy labelling rules for household tumble dryers
          </a>
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/saljare-och-tillverkare-av-produkter/produktgrupper-a-o/produkter/torktumlare-hushall/">
            Torktumlare (hushåll)
          </a>
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/hushall/spara-energi-enkla-tips/">
            Spara energi – enkla tips
          </a>
        </li>
        <li>
          EUR-Lex:{" "}
          <a href="https://eur-lex.europa.eu/legal-content/SV/TXT/?uri=CELEX%3A32012R0392">
            Kommissionens delegerade förordning (EU) nr 392/2012 (den gamla energimärkningen)
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur mycket mindre el drar en värmepumpstorktumlare?",
            a: "Enligt EU-kommissionen drog värmepumpstorktumlare i snitt 1,0 kWh per torkning år 2020, mot 2,7 kWh för kondens- och frånluftstumlare med elelement. Det är ungefär 60 procent mindre.",
          },
          {
            q: "Får man fortfarande sälja kondenstumlare?",
            a: "Sedan den 1 juli 2025 får bara torktumlare med värmepumpsteknik släppas ut på EU-marknaden. Exemplar som kom ut på marknaden före dess kan fortfarande säljas.",
          },
          {
            q: "Hur ser jag på etiketten vad en torkning drar?",
            a: "På den nya etiketten (A–G) står förbrukningen i kWh per 100 torkningar – dela med 100. På den gamla etiketten (A+++ till D) står kWh per år räknat på 160 torkningar – dela med 160.",
          },
        ]}
      />
    </ArticlePage>
  );
}
