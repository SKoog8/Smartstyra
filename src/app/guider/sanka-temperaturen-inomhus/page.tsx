import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("sanka-temperaturen-inomhus");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Sänker du inomhustemperaturen med en grad minskar energin för uppvärmning med ungefär fem procent, enligt
          Energimyndigheten.
        </strong>{" "}
        Det är den enskilt enklaste åtgärden mot en hög elräkning i ett elvärmt hus – den kostar ingenting och börjar
        verka direkt. Här räknar vi på vad det ger, och går igenom hur du sänker utan att huset blir kallt och fuktigt.
      </p>

      <h2>Så mycket sparar du per grad</h2>
      <p>
        Femprocentsregeln gäller energin till uppvärmningen, inte hela elräkningen. Hushållsel och varmvatten påverkas
        inte. Så här räknar du:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>El till uppvärmning per år</th>
              <th>1 grad lägre</th>
              <th>2 grader lägre</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>5 000 kWh (t.ex. värmepump)</td>
              <td>250 kWh – ca 625 kr</td>
              <td>500 kWh – ca 1 250 kr</td>
            </tr>
            <tr>
              <td>10 000 kWh</td>
              <td>500 kWh – ca 1 250 kr</td>
              <td>1 000 kWh – ca 2 500 kr</td>
            </tr>
            <tr>
              <td>15 000 kWh (t.ex. direktverkande el)</td>
              <td>750 kWh – ca 1 875 kr</td>
              <td>1 500 kWh – ca 3 750 kr</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        Räknat med 2,50 kronor per kWh allt inräknat. Byt mot ditt eget pris – så tar du fram det i{" "}
        <Link href="/guider/elrakningen-forklarad">guiden om elräkningen</Link>. Två grader räknas här som dubbla
        besparingen, vilket är en förenkling.
      </p>
      <p>
        Vet du inte hur mycket el som går till värmen? Jämför en vintermånad med en sommarmånad på nätbolagets Mina sidor.
        Skillnaden är ungefär värmen. <Link href="/guider/elforbrukning-villa">Så tar du reda på din förbrukning</Link>.
      </p>

      <h2>Sänk där det inte märks</h2>
      <ul>
        <li>
          <strong>Rum för rum.</strong> Sovrum, gästrum, hall och tvättstuga klarar sig ofta med lägre temperatur än
          vardagsrummet. Stäng dörrarna så att värmen stannar där du är.
        </li>
        <li>
          <strong>På natten och när ingen är hemma.</strong> Med smarta termostater sker det automatiskt.{" "}
          <Link href="/guider/smarta-elementtermostater">Smarta elementtermostater</Link> och{" "}
          <Link href="/guider/uppkopplade-golvtermostater">uppkopplade golvtermostater</Link> gör det enkelt.
        </li>
        <li>
          <strong>Under de dyraste timmarna.</strong> Huset håller värmen i flera timmar, så du kan sänka några grader
          under morgonens och kvällens pristoppar. Det sparar mer än att sänka när elen är billig.
        </li>
        <li>
          <strong>Klä dig efter årstiden.</strong> En tjockare tröja och tofflor gör en grad lägre betydligt lättare att leva med.
        </li>
      </ul>

      <Callout title="Har du värmepump? Sänk med värmekurvan" tone="butter">
        <p>
          Med bergvärme eller luft-vattenvärmepump styr du temperaturen med värmekurvan och förskjutningen, inte med
          termostaterna på elementen. Sänk förskjutningen ett steg i taget och vänta ett dygn innan du ändrar igen.
          Undvik stora och snabba sänkningar: när huset ska värmas upp igen kan värmepumpen behöva ta hjälp av elpatronen,
          som drar mycket mer el. <Link href="/guider/stall-in-varmekurvan-nibe">Så ställer du in värmekurvan</Link>.
        </p>
      </Callout>

      <h2>Hur lågt kan man gå?</h2>
      <p>
        Det finns inget rätt svar för alla. Det handlar om komfort och om vilka som bor i huset. Bor det äldre, små barn
        eller någon som är sjuk hos dig ska du vara försiktigare – Folkhälsomyndighetens råd om temperatur inomhus tar
        särskild hänsyn till känsliga grupper.
      </p>
      <p>Tänk också på huset:</p>
      <ul>
        <li>
          <strong>Fukt.</strong> Kalla rum med dålig ventilation kan få kondens på fönster och kalla ytterväggar. Stäng
          inte av värmen helt, och vädra kort och ordentligt.
        </li>
        <li>
          <strong>Vattenledningar.</strong> Rum med vattenrör, som tvättstuga och badrum, får aldrig bli så kalla att det
          finns risk för frysning.
        </li>
        <li>
          <strong>Kalla golv.</strong> Golvvärme i badrum kan sänkas, men stängs den av helt kan klinkern kännas iskall.
        </li>
      </ul>

      <h2>Kombinera med andra åtgärder</h2>
      <p>
        Lägre temperatur är bäst i kombination med att flytta värmen i tid och se till att värmepumpen jobbar så effektivt
        som möjligt. Läs <Link href="/guider/luft-luft-varmepump-pa-vintern">luft-luftvärmepumpen på vintern</Link>,{" "}
        <Link href="/guider/styr-bergvarmepumpen-efter-elpriset">styr bergvärmepumpen efter elpriset</Link> och{" "}
        <Link href="/guider/spara-el-i-villan">20 sätt att spara el i villan</Link>. Vill du räkna på just ditt hus finns{" "}
        <Link href="/kalkylator">kalkylatorn</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/hushall/spara-energi-enkla-tips/">
            Spara energi – enkla tips
          </a>{" "}
          (fem procent per grad)
        </li>
        <li>
          Folkhälsomyndigheten:{" "}
          <a href="https://www.fohm.se/contentassets/1c28701a4c8f49cabce85e3bb65695dc/hslf-fs-2024-10.pdf">
            Allmänna råd om temperatur inomhus (HSLF-FS 2024:10)
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur mycket sparar man på att sänka värmen en grad?",
            a: "Ungefär fem procent av energin till uppvärmningen, enligt Energimyndigheten. Går det 10 000 kWh om året till värmen blir det runt 500 kWh.",
          },
          {
            q: "Lönar det sig med nattsänkning?",
            a: "Med elelement och golvvärme ofta ja, särskilt om du sänker under de dyraste timmarna. Med värmepump ska sänkningen vara liten, annars kan elpatronen gå in när huset ska värmas upp igen.",
          },
          {
            q: "Kan det bli fuktproblem om jag sänker värmen?",
            a: "Det kan bli kondens i kalla rum med dålig ventilation. Sänk hellre några grader än att stänga av helt, håll ventilationen igång och vädra kort och ordentligt.",
          },
        ]}
      />
    </ArticlePage>
  );
}
