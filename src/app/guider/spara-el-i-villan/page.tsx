import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("spara-el-i-villan");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Att spara el i villan handlar om tre saker: använda mindre el, flytta det som går till timmar då elen är billig,
          och låta det ske automatiskt.
        </strong>{" "}
        När elpriset är högt ger alla tre mer än vanligt. Här är 20 åtgärder, sorterade efter hur stor effekt de brukar ha
        i en villa – med uppvärmningen först, eftersom det är där det mesta av elen tar vägen.
      </p>

      <h2>Värmen – den största posten</h2>
      <ol>
        <li>
          <strong>Sänk inomhustemperaturen en grad.</strong> Enligt Energimyndigheten minskar energin för uppvärmning med
          ungefär fem procent per grad. <Link href="/guider/sanka-temperaturen-inomhus">Så gör du utan att frysa</Link>.
        </li>
        <li>
          <strong>Sänk mer i rum du inte använder.</strong> Gästrum, förråd och tvättstuga klarar sig ofta med 16–18
          grader. Stäng dörren.
        </li>
        <li>
          <strong>Ställ in värmekurvan rätt.</strong> En för hög kurva på värmepumpen gör huset varmare än du behöver.{" "}
          <Link href="/guider/stall-in-varmekurvan-nibe">Så ställer du in värmekurvan</Link>.
        </li>
        <li>
          <strong>Kör luft-luftvärmepumpen i värmeläge.</strong> Den värmer billigare än elementen. Sänk elementen ett par
          grader så att värmepumpen tar jobbet.{" "}
          <Link href="/guider/luft-luft-varmepump-pa-vintern">Rätt inställningar för vintern</Link>.
        </li>
        <li>
          <strong>Ställ inte möbler framför element och termostater.</strong> Då känner termostaten fel temperatur och
          värmen når inte rummet.
        </li>
        <li>
          <strong>Täta där det drar.</strong> Tätningslister runt fönster och dörrar kostar lite och märks direkt i
          kalla, blåsiga dagar.
        </li>
        <li>
          <strong>Elda med ved om du har en kamin.</strong> Det kan vara billigare än el när elpriset är högt.{" "}
          <Link href="/guider/vedeldning-vad-kostar-det">Räkna på vad vedeldning kostar</Link>.
        </li>
      </ol>

      <h2>Varmvattnet</h2>
      <ol start={8}>
        <li>
          <strong>Duscha kortare.</strong> En dusch på fem minuter drar 1,25–1,5 kWh med ett vanligt duschmunstycke,
          enligt Energimyndigheten. Halverad duschtid halverar elen.
        </li>
        <li>
          <strong>Värm varmvattnet på natten.</strong> Varmvattenberedaren är ett perfekt batteri – den håller värmen i
          många timmar. <Link href="/guider/styr-varmvattenberedaren-med-shelly">Styr den efter elpriset</Link>.
        </li>
        <li>
          <strong>Diska i fylld maskin.</strong> Eco-programmet drar ungefär 0,5–1 kWh. Att diska för hand kan dra upp
          till fyra gånger så mycket.
        </li>
        <li>
          <strong>Tvätta fulla maskiner på lägre temperatur.</strong> Eco-programmet drar 0,5–1 kWh per tvätt.
        </li>
      </ol>

      <h2>Hushållselen</h2>
      <ol start={12}>
        <li>
          <strong>Häng tvätten i stället för att tumla.</strong> Ett torkprogram drar 1,5–3 kWh – två till tre gånger
          mer än själva tvätten.
        </li>
        <li>
          <strong>Rätt temperatur i kyl och frys.</strong> +4 grader i kylen och –18 i frysen räcker.
        </li>
        <li>
          <strong>Byt ut en gammal frys.</strong> En ny frys drar runt 250 kWh om året, en tio år gammal 400–500 kWh.
        </li>
        <li>
          <strong>Stäng av standby.</strong> Runt fem procent av ett hushålls el går till apparater som står i
          viloläge. <Link href="/guider/vad-drar-mest-el">Så hittar du elslukarna</Link>.
        </li>
        <li>
          <strong>Byt kvarvarande halogen mot LED.</strong> LED är fem till sex gånger effektivare än halogen.
        </li>
      </ol>

      <h2>Flytta och styra</h2>
      <ol start={17}>
        <li>
          <strong>Ladda elbilen på natten.</strong> Det är ofta den största enskilda förbrukningen som går att flytta.{" "}
          <Link href="/guider/ladda-elbilen-smart-utan-tibber">Så laddar du smart</Link>.
        </li>
        <li>
          <strong>Kör disk, tvätt och tork när elen är billig.</strong> Använd startfördröjningen. Se{" "}
          <Link href="/elpris">elpriset i dag och i morgon</Link>.
        </li>
        <li>
          <strong>Låt värmen vila under de dyraste timmarna.</strong> Huset håller värmen i flera timmar.{" "}
          <Link href="/guider/styr-bergvarmepumpen-efter-elpriset">Styr värmepumpen efter elpriset</Link>.
        </li>
        <li>
          <strong>Mät vad som drar.</strong> Du kan inte spara på det du inte ser.{" "}
          <Link href="/guider/mat-din-elforbrukning">Så mäter du förbrukningen</Link>.
        </li>
      </ol>

      <Callout title="Vad ger mest? Ett räkneexempel">
        <p>
          Anta en villa som använder 15 000 kWh om året till uppvärmning och betalar 2,50 kronor per kWh allt inräknat
          (elpris, påslag, elnät, energiskatt och moms).
        </p>
        <p>
          <strong>En grad lägre inomhus:</strong> 15 000 × 5 % = 750 kWh, alltså runt 1 900 kronor om året.
          <br />
          <strong>Häng tvätten i stället för att tumla tre gånger i veckan:</strong> 3 × 52 × 2 kWh = 312 kWh, runt 780
          kronor.
          <br />
          <strong>Byta en tio år gammal frys:</strong> cirka 200 kWh, runt 500 kronor om året.
        </p>
        <p>Byt ut siffrorna mot dina egna. Ditt totala pris per kWh får du genom att dela fakturornas belopp med antalet kWh.</p>
      </Callout>

      <h2>Börja med det som är gratis</h2>
      <p>
        Lägre temperatur, kortare duschar, fulla maskiner och tvätt på strecket kostar ingenting. Därefter kommer billiga
        prylar som tätningslister, LED-lampor och smarta uttag. Investeringar som värmepump, tilläggsisolering och
        solceller lönar sig ofta också, men tar längre tid att räkna hem. Vill du få en plan för just ditt hus kan du
        svara på fem frågor i <Link href="/ditt-hus">elplanen för ditt hus</Link>, eller räkna på besparingen i{" "}
        <Link href="/kalkylator">kalkylatorn</Link>.
      </p>
      <p>
        Bor du i elområde 3 eller 4 får du dessutom elstöd för hösten.{" "}
        <Link href="/guider/elstod-hogkostnadsskydd">Så fungerar högkostnadsskyddet</Link>.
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
          Energimarknadsinspektionen:{" "}
          <a href="https://ei.se/om-oss/nyheter/2026/2026-09-18-sa-kan-du-paverka-din-elkostnad">
            Så kan du påverka din elkostnad
          </a>
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/">
            Husguiden
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Vad sparar mest el i en villa?",
            a: "I de flesta villor är det uppvärmningen. Att sänka temperaturen, ställa in värmekurvan rätt och låta en värmepump göra jobbet ger oftast mer än alla åtgärder för hushållselen tillsammans.",
          },
          {
            q: "Lönar det sig att stänga av apparater i standby?",
            a: "Lite. Energimyndigheten anger att runt fem procent av ett hushålls el går till standby. Det är värt att stänga av det som står på dygnet runt i onödan, men det ersätter inte åtgärder för värmen.",
          },
          {
            q: "Sparar jag el på att flytta förbrukningen till natten?",
            a: "Du använder lika mycket el, men den blir billigare om du har kvartspris eller timpris. Med fast pris eller månadspris sparar du inget på att flytta.",
          },
        ]}
      />
    </ArticlePage>
  );
}
