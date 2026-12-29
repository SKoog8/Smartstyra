import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("smarta-vattenmatare");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          En smart vattenmätare är en mätare eller sensor som registrerar hur mycket vatten huset använder och skickar
          uppgifterna till en app, så att du kan se förbrukningen och få larm om något läcker.
        </strong>{" "}
        För en villaägare finns det i dag tre vägar. Kommunen kan byta din gamla mätare mot en digital, fjärravläst mätare. Du
        kan sätta en läsare på den gamla mätaren, som HomeWizard Watermeter. Eller så kan du sätta en egen sensor på
        röret, som Quandify Water Grip. Här jämför vi vad de gör, vad de kostar och vilken som passar ditt hus.
      </p>

      <h2>Tre sorters smarta vattenmätare</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Kommunens digitala mätare</th>
              <th>HomeWizard Watermeter</th>
              <th>Quandify Water Grip</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Vad det är</td>
              <td>Ny mätare som ersätter den gamla</td>
              <td>Läsare som klickas fast på den analoga mätaren</td>
              <td>Ultraljudssensor som spänns fast utanpå röret</td>
            </tr>
            <tr>
              <td>Pris</td>
              <td>Ingår i VA-avgiften</td>
              <td>589 kr hos HomeWizard</td>
              <td>2 495 kr hos Quandify</td>
            </tr>
            <tr>
              <td>Installation</td>
              <td>Kommunen byter</td>
              <td>Själv, utan verktyg</td>
              <td>Själv, utan rörmokare</td>
            </tr>
            <tr>
              <td>Kräver</td>
              <td>Att din kommun har bytt</td>
              <td>En analog mätare av rätt märke</td>
              <td>Ett rör på 15–32 mm som går att komma åt</td>
            </tr>
            <tr>
              <td>Läckagelarm</td>
              <td>Kommunen kan se avvikelser, hur du får veta varierar</td>
              <td>Egna aviseringar ingår i Energy+, 11 kr/mån</td>
              <td>Ingår, utan abonnemang</td>
            </tr>
            <tr>
              <td>Varmt och kallt vatten</td>
              <td>Nej, bara inkommande vatten</td>
              <td>Nej, bara det mätaren visar</td>
              <td>Ja, mäter även vattnets temperatur</td>
            </tr>
            <tr>
              <td>Smarta hem</td>
              <td>Sällan öppen data</td>
              <td>Öppet API lokalt med USB-ström</td>
              <td>Home Assistant och Homey via integrationer</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Priserna är tillverkarnas egna och kontrollerade den 21 december 2026. Vi har inte testat produkterna själva.</p>

      <h2>Kommunens digitala vattenmätare</h2>
      <p>
        Många kommuner byter nu ut de gamla mekaniska mätarna mot digitala mätare som skickar mätvärdena trådlöst. Nacka
        vatten och avfall blev klara med cirka 14 000 mätare i december 2025, och VA SYD ska ha bytt alla mätare i Malmö,
        Lund, Burlöv, Eslöv och Lomma senast 2030. Mätaren ägs av VA-huvudmannen, men du som fastighetsägare kan behöva se till att mätarplatsen uppfyller kraven innan bytet.
      </p>
      <p>Det här får du enligt kommunerna:</p>
      <ul>
        <li>Du slipper läsa av mätaren och rapportera mätarställningen.</li>
        <li>Fakturan bygger på din faktiska förbrukning, inte på en uppskattning.</li>
        <li>Löpande mätning gör att kommunen kan upptäcka avvikelser, till exempel en toalett som står och rinner.</li>
      </ul>
      <p>
        Hur mycket du själv ser varierar. Nacka skrev att en app med förbrukningen skulle komma i början av 2026, och VA SYD
        skriver att kunderna ska kunna följa sin förbrukning. Kolla din kommuns webbplats eller Mina sidor. Data från
        mätaren är ofta krypterad, så den går sällan att läsa in i ditt eget smarta hem.
      </p>

      <h2>HomeWizard Watermeter: billigast om du har en gammal mätare</h2>
      <p>
        HomeWizards vattenmätare sätts i en hållare ovanpå den analoga mätaren och läser av när visaren snurrar. Den passar
        mätare från bland annat Zenner, Sensus, Itron, Elster, Honeywell och Diehl, men inte mätare med flera visare,
        täckglas eller plastvisare. Har kommunen redan satt in en digital mätare har du alltså ingen nytta av den.
      </p>
      <p>
        Med USB-C-kabel får du förbrukningen i realtid och kan mäta upp till 200 liter i minuten. På batteri (59 kr extra)
        uppdateras appen fyra gånger om dagen och batterierna räcker ungefär ett år. Larm om onormal förbrukning kräver
        abonnemanget Energy+. Har du redan en HomeWizard-mätare för elen ser du el och vatten i samma app, se{" "}
        <Link href="/guider/mat-din-elforbrukning">mät din elförbrukning</Link>.
      </p>

      <h2>Quandify Water Grip: läckagelarm utan rörmokare</h2>
      <p>
        Water Grip är svensk och utvecklad tillsammans med Länsförsäkringar. Den spänns fast utanpå inkommande vattenrör och
        mäter flödet med ultraljud, så den fungerar oavsett vilken mätare kommunen har. Den passar koppar, PEX och
        flerskiktsrör på 15–32 mm, men inte slangar eller flexibla rör. Den drivs av två AA-batterier, som enligt Quandify
        räcker upp till tre år, eller med USB-C.
      </p>
      <p>
        Larmen kommer i tre steg enligt Quandify. Rinner det kraftigt, som vid ett rörbrott, larmar den inom ungefär 90
        sekunder. Rinner det lite i 45 minuter blir det ett larm om ovanlig förbrukning. Och om vattnet aldrig står stilla en
        hel timme på ett dygn, räknas det som ett dolt läckage. Quandify säljer också CubicSecure, en ventil som stänger av
        vattnet själv vid läckage. Den monteras på inkommande ledning av en VVS-installatör.
      </p>

      <h2>Så mycket kan ett litet läckage bli</h2>
      <Callout title="Räkna på ett dolt läckage">
        <p>
          Quandifys gräns för dolt läckage är 0,08 liter i minuten. Det låter lite, men det blir 0,08 × 60 × 24 = cirka 115
          liter om dygnet och ungefär <strong>42 kubikmeter om året</strong>. Multiplicera med det rörliga priset per
          kubikmeter på din VA-faktura för att se vad det kostar. Är det varmvatten som läcker tillkommer el för att värma
          det, se <Link href="/guider/vad-kostar-en-dusch-och-en-tvatt">vad kostar en dusch och en tvätt</Link>.
        </p>
      </Callout>

      <h2>Vilken ska du välja?</h2>
      <ul>
        <li>
          <strong>Har kommunen bytt till digital mätare</strong>, börja med det kommunen erbjuder. Vill du ha egna larm och
          data i appen är Water Grip det alternativ som fungerar på alla mätare.
        </li>
        <li>
          <strong>Har du en analog mätare av ett märke som stöds</strong> och mest vill följa förbrukningen, är HomeWizard
          billigast. Tänk på att larm kostar 11 kronor i månaden.
        </li>
        <li>
          <strong>Vill du skydda huset mot vattenskador</strong>, till exempel ett fritidshus som står tomt, är Water Grip
          eller en avstängningsventil bättre val.
        </li>
        <li>
          <strong>Har du ett smart hem</strong> med <Link href="/guider/home-assistant-for-elstyrning">Home Assistant</Link>{" "}
          kan både HomeWizard och Quandify kopplas in, så att du kan bygga egna automatiseringar.
        </li>
      </ul>
      <p>
        Vill du hellre ha en sensor som larmar när golvet blir blött? Se{" "}
        <Link href="/produkter/vattenmatare-och-lackagelarm">vattenmätare och läckagelarm</Link>.
      </p>
      <p>
        Mätaren som kommunen äger får du inte flytta eller bygga om. Allt som kräver ingrepp i vattenledningen, som en
        avstängningsventil, ska göras av en VVS-installatör. Vill du ladda HomeWizard med USB-ström behövs ett eluttag i
        närheten. Saknas det och ska ett nytt dras, ska det göras av ett registrerat elinstallationsföretag.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Quandify: <a href="https://quandify.com/products/watergrip">Water Grip</a> och{" "}
          <a href="https://quandify.com/pages/cubicsecure-landing">CubicSecure</a> (läst 21 december 2026)
        </li>
        <li>
          HomeWizard: <a href="https://www.homewizard.com/sv/vattenmatare/">Vattenmätare</a>,{" "}
          <a href="https://helpdesk.homewizard.com/sv/articles/6287701-fungerar-watermeter-med-min-analoga-vattenmatare">
            Fungerar Watermeter med min analoga vattenmätare?
          </a>{" "}
          och{" "}
          <a href="https://helpdesk.homewizard.com/sv/articles/6287312-anvandning-av-vattenmataren-for-batterier">
            Användning av vattenmätaren för batterier
          </a>
        </li>
        <li>
          VA SYD:{" "}
          <a href="https://www.mynewsdesk.com/se/vasyd/news/smarta-vattenmaetare-ger-effekter-paa-hela-va-systemet-414884">
            Smarta vattenmätare ger effekter på hela VA-systemet
          </a>
        </li>
        <li>
          Dagens VA:{" "}
          <a href="https://www.dagensva.se/20251217/43970/14-000-vattenmatare-bytta-nacka-tar-fullt-digitalt-steg">
            14 000 vattenmätare bytta – Nacka tar fullt digitalt steg
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Vilken smart vattenmätare är bäst för villa?",
            a: "Det beror på din mätare. Har du en analog mätare av ett märke som stöds är HomeWizard Watermeter billigast, 589 kronor. Quandify Water Grip för 2 495 kronor fungerar oavsett mätare eftersom den sitter på röret, och har läckagelarm utan abonnemang.",
          },
          {
            q: "Kan jag se förbrukningen från kommunens digitala vattenmätare?",
            a: "Ofta, men det varierar. Flera kommuner visar förbrukningen på Mina sidor eller i en app. Data från själva mätaren är vanligen krypterad och går sällan att läsa in i ett eget smart hem.",
          },
          {
            q: "Fungerar HomeWizard Watermeter med en digital vattenmätare?",
            a: "Nej. HomeWizard Watermeter läser av en analog mätare med snurrande visare, och fungerar inte med mätare som har flera visare, täckglas eller plastvisare.",
          },
        ]}
      />
    </ArticlePage>
  );
}
