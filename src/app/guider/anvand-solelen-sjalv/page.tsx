import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("anvand-solelen-sjalv");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Egenanvändning är den del av solelen du använder i huset i samma stund som den produceras, i stället för att
          sälja den på elnätet.
        </strong>{" "}
        Den har blivit den viktigaste siffran i solcellskalkylen. Skattereduktionen för såld el försvann 2026, och från 1
        januari 2027 får nätbolaget ta betalt för inmatningen. Samtidigt sparar varje kWh du använder själv hela elpriset,
        överföringsavgiften och energiskatten. Här är fem sätt att flytta förbrukningen till soltimmarna.
      </p>

      <h2>Varför egenanvändning lönar sig mer 2027</h2>
      <p>
        I vårt <Link href="/guider/salja-solel-2027">räkneexempel för att sälja solel</Link> är en såld kWh värd drygt 50
        öre, medan en kWh du använder själv sparar ungefär 1,20 kronor. Exemplet bygger på antaganden, men skillnaden är
        stor även med andra siffror, eftersom energiskatten ensam är 45,25 öre per kWh med moms 2027. Enligt Ei uppstår
        heller ingen kostnad för inmatning för el du använder själv, så en eventuell ny{" "}
        <Link href="/guider/natavgift-solceller-2027">inmatningsavgift</Link> slår bara mot det du säljer.
      </p>

      <h2>1. Kör tvätt, disk och torktumlare mitt på dagen</h2>
      <p>
        Det enklaste är att starta maskinerna när solen står högt. Har du inte hemma då, använd fördröjd start eller ett
        smart uttag. Enligt Energimyndighetens schablon drar en tvätt ungefär 0,75 kWh och ett torkprogram 2,25 kWh,
        så flera maskiner i veckan ger en märkbar skillnad över en sommar. Vad maskinerna drar läser du i <Link href="/guider/vad-kostar-en-dusch-och-en-tvatt">vad kostar en dusch
        och en tvätt</Link>.
      </p>

      <h2>2. Värm varmvattnet med solel</h2>
      <p>
        Varmvattenberedaren är husets bästa batteri. En vanlig beredare på 300 liter kan lagra flera kWh som värme. Styr den
        med ett relä så att den värmer när solcellerna producerar ett överskott, och vilar på kvällen. Hur du gör finns i{" "}
        <Link href="/guider/styr-varmvattenberedaren-med-shelly">styr varmvattenberedaren med Shelly</Link>. Inkopplingen i
        elcentralen ska göras av ett registrerat elinstallationsföretag.
      </p>

      <h2>3. Ladda elbilen när solen skiner</h2>
      <p>
        En elbil kan ta emot mycket el på kort tid, så den passar bra för ett sommaröverskott. Flera laddboxar och appar kan
        följa solcellernas produktion och ladda med överskottet. Står bilen hemma på dagarna, eller under helgen, kan en stor
        del av sommarens laddning komma från taket. Se{" "}
        <Link href="/guider/ladda-elbilen-smart-utan-tibber">ladda elbilen smart</Link>.
      </p>

      <h2>4. Låt värmepumpen och poolen jobba på dagen</h2>
      <p>
        En luft-vatten-värmepump eller bergvärmepump kan få höja temperaturen i varmvattnet eller huset ett par grader när
        solen skiner, och hålla igen på kvällen. Har du pool eller spabad är dagtid den självklara tiden för pump och värme.
        Hur mycket det går att flytta beror på pumpens styrning, och det går ofta att ställa in i pumpens app eller via ett
        externt styrsystem.
      </p>

      <h2>5. Skaffa ett hembatteri, om kalkylen håller</h2>
      <p>
        Ett hembatteri sparar dagens överskott till kvällen. Det är den åtgärd som höjer egenanvändningen mest, men också den
        dyraste. Det gröna avdraget är 50 procent av arbete och material för ett batteri som kopplas till egna solceller, och ett batteri som styrs efter
        elpriset kan även ladda billigt på natten och{" "}
        <Link href="/guider/sank-effektavgiften-tibber-hembatteri">kapa effekttopparna</Link>. Räkna på det innan du köper,
        med hjälp av <Link href="/guider/smart-styrning-hembatteri">smart styrning av hembatteri</Link>.
      </p>
      <Callout title="Så räknar du på det du flyttar">
        <p>
          Värde per år = flyttade kWh × (värdet när du använder den − värdet när du säljer den). Med antagandena i
          räkneexemplet blir det ungefär 0,70 kronor per kWh. Flyttar du 1 000 kWh om året från försäljning till eget bruk
          blir det runt 700 kronor. Med dina egna priser kan siffran bli både högre och lägre.
        </p>
      </Callout>

      <h2>Mät först</h2>
      <p>
        Börja med att ta reda på hur mycket du säljer i dag och när. Växelriktarens app och nätbolagets timvärden visar det.
        En energimätare på elmätarens HAN-port ger ännu bättre koll, se{" "}
        <Link href="/guider/mat-din-elforbrukning">mät din elförbrukning</Link>. Då ser du vilka timmar överskottet är störst
        och vad som är värt att flytta.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimarknadsinspektionen:{" "}
          <a href="https://ei.se/konsument/el/mikroproduktion-av-el/fragor-och-svar----natavgift-solcellsanlaggning">
            Frågor och svar – nätavgift solcellsanläggning
          </a>
        </li>
        <li>
          Skatteverket:{" "}
          <a href="https://www.skatteverket.se/privat/fastigheterochbostad/inkomsterfranbostad/mikroproduktionavfornybarelprivatbostad.4.12815e4f14a62bc048f41a7.html">
            Mikroproduktion av förnybar el – privatbostad
          </a>{" "}
          och{" "}
          <a href="https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik.4.676f4884175c97df4192860.html">
            Skattereduktion för installation av grön teknik
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Är det bättre att använda solelen själv än att sälja den?",
            a: "Ja, i nästan alla fall. En kWh du använder själv sparar elpris, överföringsavgift och energiskatt, medan en såld kWh oftast bara ger elbörsens pris för stunden plus en liten ersättning från nätbolaget.",
          },
          {
            q: "Vad är det billigaste sättet att öka egenanvändningen?",
            a: "Att köra tvätt, disk och torktumlare mitt på dagen kostar ingenting. Att låta varmvattenberedaren värmas av solelen är nästa steg, och kräver ett relä som installeras av ett registrerat elinstallationsföretag.",
          },
          {
            q: "Lönar sig ett hembatteri till solcellerna 2027?",
            a: "Det beror på hur mycket du säljer, vad batteriet kostar efter grönt avdrag och om det även styrs efter elpriset. Ett batteri ger mest när det både lagrar solel och laddar billigt på natten. Räkna på din egen förbrukning innan du köper.",
          },
        ]}
      />
    </ArticlePage>
  );
}
