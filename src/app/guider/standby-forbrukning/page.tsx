import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("standby-forbrukning");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Standbyförbrukning är den el en apparat drar när den inte används men ändå sitter i uttaget – i viloläge, med
          en lampa som lyser eller redo att väckas av fjärrkontrollen eller nätverket.
        </strong>{" "}
        Varje apparat drar lite, men de står på dygnet runt, året om. Energimyndigheten uppskattar att ungefär 5 procent
        av ett hushålls elanvändning går till standby. Här går vi igenom hur mycket det blir, vilka apparater som brukar
        dra mest och hur du hittar och stänger av dem.
      </p>

      <h2>Standby, frånläge och nätverksstandby – vad är skillnaden?</h2>
      <p>EU:s ekodesignregler skiljer på tre lägen, och det är bra att känna till dem när du läser en manual:</p>
      <ul>
        <li>
          <strong>Frånläge</strong> – apparaten är avstängd men sitter i uttaget. Den kan inte startas med
          fjärrkontrollen.
        </li>
        <li>
          <strong>Standby</strong> – apparaten väntar på att du ska starta den, till exempel med fjärrkontrollen, eller
          visar en klocka eller status.
        </li>
        <li>
          <strong>Nätverksstandby</strong> – apparaten är uppkopplad och kan väckas via nätverket. Det gäller till
          exempel tv-boxar, skrivare, spelkonsoler och modem.
        </li>
      </ul>
      <p>
        Det är nätverksstandby som kan dra mest, eftersom apparaten håller kontakten med nätverket hela tiden.
      </p>

      <h2>Vad får en apparat dra i standby?</h2>
      <p>
        Sedan den 9 maj 2025 gäller EU-förordningen 2023/826 för nya elektriska och elektroniska produkter för hem och
        kontor. Enligt Energimyndigheten innebär den att:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Läge</th>
              <th>Från 2025</th>
              <th>Från 2027</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Standby</td>
              <td>högst 0,5 W</td>
              <td>högst 0,5 W</td>
            </tr>
            <tr>
              <td>Standby med display</td>
              <td>högst 0,8 W</td>
              <td>högst 0,8 W</td>
            </tr>
            <tr>
              <td>Frånläge</td>
              <td>högst 0,5 W</td>
              <td>högst 0,3 W</td>
            </tr>
            <tr>
              <td>Nätverksstandby</td>
              <td>–</td>
              <td>högst 2–7 W beroende på produkt</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Kraven gäller produkter som säljs efter att reglerna trätt i kraft. Det du redan har hemma följer äldre regler,
        och riktigt gamla apparater kan vara från tiden före de första kraven 2009. Vissa produkter, som tvättmaskiner,
        diskmaskiner och torktumlare, har i stället egna standbykrav i sina produktregler.
      </p>

      <h2>Så mycket kostar en watt som går dygnet runt</h2>
      <p>
        Räkna så här: effekten i watt gånger årets 8 760 timmar, delat med tusen, ger kilowattimmar per år. Gånger ditt
        elpris blir det kronor.
      </p>
      <Callout title="Räkneexempel (med antaganden)">
        <p>
          Vi antar ett totalpris på 2 kronor per kWh, med elhandel, nätavgift, skatt och moms. Byt mot ditt eget pris.
        </p>
        <ul>
          <li>1 W dygnet runt = 8,8 kWh per år, cirka 18 kr</li>
          <li>5 W = 44 kWh per år, cirka 88 kr</li>
          <li>10 W = 88 kWh per år, cirka 175 kr</li>
          <li>30 W = 263 kWh per år, cirka 525 kr</li>
        </ul>
        <p>
          En ny apparat som håller sig under 0,5 W kostar alltså under 10 kronor om året i standby. Det är de äldre
          prylarna och allt som är uppkopplat som drar upp summan.
        </p>
      </Callout>
      <p>
        EU-kommissionen räknar med att ett genomsnittligt hushåll i EU hade 18 apparater som drog el i standby eller
        frånläge år 2020. Många små förbrukare blir tillsammans en grundlast som aldrig stängs av. Vill du se hur mycket
        det blir i ditt hus kan du prova <Link href="/kalkylator">kalkylatorn</Link>, där standby är en av posterna.
      </p>

      <h2>Var brukar standbyförbrukningen sitta?</h2>
      <ul>
        <li>
          <strong>Tv-bänken:</strong> tv, tv-box, soundbar, spelkonsol och förstärkare. Många tv-apparater och konsoler
          har ett snabbstartsläge eller ett läge där de kan väckas via nätverket – se i manualen vad det drar och stäng
          av det om du inte behöver det.
        </li>
        <li>
          <strong>Datorhörnan:</strong> stationär dator, skärmar, skrivare och högtalare.
        </li>
        <li>
          <strong>Laddare och nätadaptrar</strong> som sitter kvar i uttaget.
        </li>
        <li>
          <strong>Köket:</strong> kaffemaskin, mikrovågsugn och ugn med klocka.
        </li>
      </ul>
      <p>
        Det här är ledtrådar, inte facit. Hur mycket just dina apparater drar tar du bara reda på genom att mäta.
      </p>

      <p>
        Smarta lampor drar också el när de är släckta. Vad det kostar står i{" "}
        <Link href="/guider/smarta-lampor-standby">sparar smarta lampor el eller drar de mer i standby?</Link>
      </p>

      <h2>Så hittar du dina standbytjuvar</h2>
      <p>
        Börja med grundlasten: läs av elmätaren sent på kvällen och tidigt på morgonen, eller titta på timmarna mitt i
        natten i elhandlarens app. Hur du gör steg för steg står i{" "}
        <Link href="/guider/mat-din-elforbrukning">guiden om att mäta elförbrukningen</Link>.
      </p>
      <p>
        Sätt sedan en smart kontakt med energimätning mellan uttaget och grenuttaget vid tv-bänken eller datorn. Stäng
        av allt som vanligt och läs av vad det drar. Låt kontakten sitta ett par dygn för att fånga apparater som vaknar
        då och då för att uppdatera sig.
      </p>
      <Products ids={["tapo-p110", "shelly-plug-s-gen3"]} />

      <h2>Så stänger du av</h2>
      <ul>
        <li>
          <strong>Grenuttag med strömbrytare</strong> för tv-bänken och datorn. Ett klick när du går och lägger dig.
        </li>
        <li>
          <strong>En smart kontakt med schema</strong> som slår av grenuttaget på natten och när ni är bortresta. Tänk
          på att vissa apparater, till exempel tv-boxar, kan behöva stå på för att ta emot uppdateringar – och att
          routern behövs om du har smarta prylar som ska fungera.
        </li>
        <li>
          <strong>Inställningarna i apparaten:</strong> stäng av snabbstart, nätverksväckning och alltid-på-skärm där
          det går.
        </li>
        <li>
          <strong>Dra ur laddarna</strong> när de inte används.
        </li>
      </ul>
      <p>
        Vill du ha fast installerade uttag som slås av med en brytare vid dörren ska det göras av ett registrerat
        elinstallationsföretag.
      </p>

      <h2>Hur viktigt är det i en villa?</h2>
      <p>
        Standby är lätt att göra något åt, men det är sällan där de stora pengarna finns i en villa. Uppvärmningen och
        varmvattnet drar oftast långt mer. Se standby som en snabb vinst och lägg sedan krutet på värmen.{" "}
        <Link href="/guider/vad-drar-mest-el-hemma">Så ser du vad som drar mest el hemma</Link> och{" "}
        <Link href="/guider/normal-elforbrukning-villa">vad som är normal förbrukning för en villa</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/hushall/spara-energi-enkla-tips/">
            Spara energi – enkla tips
          </a>
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/saljare-och-tillverkare-av-produkter/produktgrupper-a-o/produkter/standby-offmode-forluster-och-natverksstandby/">
            Standby, offmode-förluster och nätverksstandby
          </a>
        </li>
        <li>
          EU-kommissionen:{" "}
          <a href="https://energy-efficient-products.ec.europa.eu/product-list/standby-networked-standby-and-mode_en">
            Standby, networked standby and Off mode
          </a>
        </li>
        <li>
          EUR-Lex:{" "}
          <a href="https://eur-lex.europa.eu/legal-content/SV/TXT/?uri=CELEX%3A32023R0826">
            Kommissionens förordning (EU) 2023/826
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur mycket el går till standby?",
            a: "Enligt Energimyndigheten cirka 5 procent av ett hushålls elanvändning. I en villa med elvärme är andelen av hela räkningen mindre, eftersom värmen drar så mycket mer.",
          },
          {
            q: "Hur mycket får en ny apparat dra i standby?",
            a: "Sedan maj 2025 högst 0,5 W i standby och 0,8 W om den visar en display. Från 2027 sänks gränsen för frånläge till 0,3 W, och nätverksstandby får dra högst 2–7 W beroende på produkt.",
          },
          {
            q: "Lönar det sig att dra ur sladden?",
            a: "För en ny apparat som drar under en halv watt blir det bara några kronor om året. För äldre och uppkopplade apparater kan det bli mer – mät först, så vet du var det lönar sig.",
          },
        ]}
      />
    </ArticlePage>
  );
}
