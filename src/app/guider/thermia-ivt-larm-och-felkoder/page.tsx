import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("thermia-ivt-larm-och-felkoder");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Ett larm på en Thermia- eller IVT-värmepump är styrsystemets besked om att något avviker från normal drift
        </strong>
        . IVT visar en fyrsiffrig larmkod, medan Thermia oftast skriver felet i klartext. Larmet spelar roll för
        elräkningen också: stannar kompressorn kan elpatronen ta över värmen, och då drar huset betydligt mer el.
      </p>

      <h2>Gör så här när värmepumpen larmar</h2>
      <ol>
        <li>
          <strong>Skriv upp larmet.</strong> Notera koden eller texten, eller ta en bild av displayen.
        </li>
        <li>
          <strong>Kontrollera flödet.</strong> Öppna termostaterna, läs av trycket i värmesystemet och lufta elementen.
          Dåligt flöde och luft ligger bakom flera av de vanliga larmen på båda märkena.
        </li>
        <li>
          <strong>Kvittera larmet</strong> när du har åtgärdat orsaken.
        </li>
        <li>
          <strong>Kommer larmet tillbaka?</strong> Kontakta installatören och uppge larmet och pumpens modell.
        </li>
      </ol>

      <h2>Thermia-larm: vad betyder rött, gult och grönt?</h2>
      <p>Atlas, Calibra, Calibra E och Calibra E Cool delar in larmen i tre klasser:</p>
      <ul>
        <li>
          <strong>Klass A, röd skärm:</strong> pumpen stoppas och varmvattnet slutar värmas. Elpatronen tar automatiskt
          över uppvärmningen. Larmet måste kvitteras.
        </li>
        <li>
          <strong>Klass B, gul skärm:</strong> pumpen går vidare, men larmet måste kvitteras.
        </li>
        <li>
          <strong>Klass C, grön skärm:</strong> en tillfällig avvikelse. Du behöver inte göra något.
        </li>
      </ul>
      <p>
        Färgerna skiljer sig mellan modeller. På Diplomat Inverter är skärmen gul även vid klass C. Äldre Diplomat har
        ingen färgskala alls, utan en grön lampa som börjar blinka.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Thermia-larm</th>
              <th>Modeller</th>
              <th>Vad det betyder och vad du gör</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Högtryck</td>
              <td>Atlas, Calibra</td>
              <td>Ofta luft eller dåligt flöde i värmesystemet eller varmvattentanken. Åtgärda och kvittera</td>
            </tr>
            <tr>
              <td>Lågtryck</td>
              <td>Atlas, Calibra</td>
              <td>
                Ofta luft eller dåligt flöde i köldbärarkretsen, alltså slangen i marken. Kontrollera nivån och
                kvittera. Återkommer det: servicetekniker
              </td>
            </tr>
            <tr>
              <td>Intern elpatron</td>
              <td>Atlas, Calibra</td>
              <td>Elpatronens överhettningsskydd har löst ut, normalt på grund av luft eller dåligt flöde</td>
            </tr>
            <tr>
              <td>HÖGTRYCK LÖST</td>
              <td>Äldre Diplomat</td>
              <td>Kontrollera trycket i värmesystemet, fyll på vid behov och återställ</td>
            </tr>
            <tr>
              <td>LÅGTRYCK LÖST</td>
              <td>Äldre Diplomat</td>
              <td>Kontrollera nivån i köldbärarkretsen och kontakta en servicetekniker</td>
            </tr>
            <tr>
              <td>FEL FASFÖLJD</td>
              <td>Äldre Diplomat</td>
              <td>Kan komma efter ett strömavbrott. Återställ, och bryt vid behov strömmen i en minut eller två</td>
            </tr>
            <tr>
              <td>UTEGIVARE</td>
              <td>iTec XT, iTec XTR</td>
              <td>Troligen fel på givaren eller kabeln. Leta efter synliga skador. Kvarstår larmet: installatör</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Återställ larm på Thermia</h2>
      <p>
        På Atlas, Calibra och Diplomat Inverter trycker du på larmsymbolen och väljer att återställa samtliga larm. På
        äldre Diplomat och på iTec XT och XTR ställer du driftläget på AV och sedan tillbaka på det läge du vill ha,
        normalt AUTO. Låt inte en iTec stå avstängd på vintern mer än korta stunder. Thermia varnar för att systemet
        kan ta skada av kylan.
      </p>

      <h2>IVT-larmkoder: vanliga koder och vad du gör</h2>
      <p>
        IVT har en{" "}
        <a href="https://www.ivt.se/support/larmkoder/">sökfunktion för larmkoder</a> för AirX, AirSplit 200/300, Geo
        312/412, Geo 500/600 och Vent 202/302/402. Här är ett urval. Samma kod kan ha olika orsak på olika modeller, så
        sök alltid på din egen pump också.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Kod</th>
              <th>Betydelse</th>
              <th>Vad du kan göra enligt IVT</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>5246</td>
              <td>Trycket är under 0,5 bar eller så har överhettningsskyddet löst ut</td>
              <td>Öppna alla termostater helt och lufta systemet</td>
            </tr>
            <tr>
              <td>5271</td>
              <td>Hög framledningstemperatur</td>
              <td>Öppna termostaterna, rengör partikelfiltret och lufta</td>
            </tr>
            <tr>
              <td>5284</td>
              <td>Legionellaspetsen till 65 °C blev inte klar</td>
              <td>Oftast inget. Pumpen gör ett nytt försök</td>
            </tr>
            <tr>
              <td>5298, 5299, 5507, 5508</td>
              <td>Högt tryck: varning eller larm</td>
              <td>Öppna termostaterna, rengör partikelfiltret och lufta</td>
            </tr>
            <tr>
              <td>5347</td>
              <td>Låg spänning. Visas även efter strömavbrott</td>
              <td>Kontrollera säkringarna. Återkommer varningen: kontakta elleverantören</td>
            </tr>
            <tr>
              <td>5276</td>
              <td>Lågt tryck i köldbäraren (Geo)</td>
              <td>Kontrollera trycket och kontakta installatören</td>
            </tr>
            <tr>
              <td>5594</td>
              <td>Luft i systemet</td>
              <td>Lufta, öppna termostaterna och rengör filtret</td>
            </tr>
            <tr>
              <td>5596</td>
              <td>Rengör luftfiltret (Vent)</td>
              <td>En påminnelse varannan månad. Rengör filtret</td>
            </tr>
            <tr>
              <td>5666, 5667</td>
              <td>Lågt förångningstryck (Vent)</td>
              <td>Kontrollera luftfiltret och luftflödet. Hjälper det inte: installatör</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        I handledningen för Geo 600C betyder röd symbol ett låsande eller blockerande larm som kräver service. Gul är en
        varning, och då fortsätter pumpen att fungera. Du bekräftar larmet genom att trycka på rutan i displayen. Så
        länge symbolen syns finns felet kvar.
      </p>

      <h2>Så påverkar larmet elräkningen</h2>
      <p>
        Thermia skriver att det kan bli dyrt att värma huset och varmvattnet med bara elpatronen under en längre tid. Så
        här kan du räkna på det:
      </p>
      <Callout title="Räkneexempel: en vecka på elpatron" tone="butter">
        <p>
          Anta att huset behöver 60 kWh värme per dygn, att pumpen normalt ger 3 kWh värme per kWh el och att elen kostar
          2 kr/kWh med allt inräknat. Med kompressorn går det åt 140 kWh på en vecka, alltså 280 kr. Med bara elpatronen
          går det åt 420 kWh, alltså 840 kr. Skillnaden är 560 kr. Byt ut siffrorna mot dina egna.
        </p>
      </Callout>
      <p>
        Går elpatronen utan att pumpen larmar? Läs{" "}
        <Link href="/guider/elpatron-gar-hela-tiden">varför elpatronen går hela tiden</Link>. Är det för varmt inne ska
        du inte strypa termostaterna, eftersom det kan ge just flödeslarm. Sänk i stället värmekurvan, på{" "}
        <Link href="/guider/stall-in-varmekurvan-thermia">Thermia</Link> eller{" "}
        <Link href="/guider/stall-in-varmekurvan-ivt">IVT</Link>.
      </p>

      <h2>När ska du ringa installatören?</h2>
      <p>
        Ring om larmet kommer tillbaka, om det inte går att återställa eller om det gäller en trasig givare. Detsamma
        gäller om köldbärarvätska behöver fyllas på.
      </p>
      <Callout title="Det här lämnar du till fackfolk" tone="clay">
        <p>
          Arbete med pumpens fasta elanslutning ska göras av ett registrerat elinstallationsföretag, och köldmediekretsen
          lämnar du till servicefirman. Är du osäker på hur du rengör partikelfiltret eller återställer
          överhettningsskyddet, låt installatören visa dig.
        </p>
      </Callout>

      <h2>Källor</h2>
      <ul>
        <li>
          IVT: <a href="https://www.ivt.se/support/larmkoder/">Larmkoder</a> och{" "}
          <a href="https://www.ivt.se/energispararen/om-varmepumpen-larmar/">Larmet går – vad gör man?</a> (lästa 27
          december 2026)
        </li>
        <li>
          IVT:{" "}
          <a href="https://vvs.teamwahlin.se/wp-content/uploads/2022/10/Agarmanual-IVT-Geo-600-C.pdf">
            Användarhandledning Geo 600C
          </a>{" "}
          (2022, larm och symboler)
        </li>
        <li>
          Thermia:{" "}
          <a href="http://login.thermia.se/umbraco/downloadFile.asp?dokfilid=6184">
            Bruksanvisning Atlas, Calibra, Calibra E och Calibra E Cool
          </a>{" "}
          (larmklasser och larmmeddelanden)
        </li>
        <li>
          Thermia:{" "}
          <a href="http://login.thermia.se/umbraco/downloadFile.asp?dokfilid=1557">Användarhandbok Diplomat med flera</a>
          ,{" "}
          <a href="http://login.thermia.se/umbraco/downloadFile.asp?dokfilid=2702">Bruksanvisning Diplomat Inverter</a>{" "}
          och <a href="http://login.thermia.se/umbraco/downloadFile.asp?dokfilid=5432">Bruksanvisning iTec XT och XTR</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur återställer jag larmet på en Thermia-värmepump?",
            a: "På Atlas, Calibra och Diplomat Inverter trycker du på larmsymbolen och återställer samtliga larm. På äldre Diplomat och iTec XT ställer du driftläget på AV och sedan tillbaka, normalt till AUTO.",
          },
          {
            q: "Vad betyder larmkod 5507 och 5508 på IVT?",
            a: "Högt tryck, oftast för att vattnet i värmesystemet inte flödar som det ska. IVT:s råd är att öppna termostaterna, rengöra partikelfiltret och lufta systemet.",
          },
          {
            q: "Får jag värme även när Thermia-pumpen larmar?",
            a: "Vid ett klass A-larm på Atlas och Calibra tar elpatronen automatiskt över uppvärmningen, men varmvattnet slutar värmas. Det håller huset varmt men drar mer el, så låt det inte stå längre än nödvändigt.",
          },
        ]}
      />
    </ArticlePage>
  );
}
