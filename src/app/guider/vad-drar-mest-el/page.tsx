import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("vad-drar-mest-el");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Det som drar mest el i en villa är nästan alltid det som värmer: uppvärmningen av huset, varmvattnet och – om du
          har en – elbilen och spabadet.
        </strong>{" "}
        Lampor, tv och laddare märks knappt i jämförelse. Ändå är det ofta där folk börjar spara. Här är en genomgång av
        de vanliga elslukarna och hur du räknar ut vad en apparat kostar dig.
      </p>

      <h2>Så räknar du ut vad en apparat drar</h2>
      <p>
        Energi är effekt gånger tid. En apparat på 2 000 watt (2 kW) som går i en timme drar 2 kWh. Effekten står på
        typskylten eller i manualen. För saker som går av och på, som kyl, frys och värmepump, räcker inte typskylten –
        då behöver du mäta.
      </p>
      <Callout title="Formeln">
        <p>
          kW × timmar = kWh. kWh × ditt pris per kWh = kostnad.
          <br />
          Exempel: en kupévärmare på 1 kW som står på två timmar varje morgon i 90 vinterdagar drar 1 × 2 × 90 = 180 kWh.
          Med 2,50 kronor per kWh allt inräknat blir det 450 kronor för vintern.
        </p>
      </Callout>

      <h2>De största elslukarna i en villa</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Vad</th>
              <th>Ungefär hur mycket</th>
              <th>Gå vidare</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Uppvärmning med el</td>
              <td>Oftast den största posten, särskilt med direktverkande el eller elpanna</td>
              <td>
                <Link href="/guider/sanka-temperaturen-inomhus">Sänk temperaturen</Link>
              </td>
            </tr>
            <tr>
              <td>Varmvatten</td>
              <td>En dusch på fem minuter: 1,25–1,5 kWh</td>
              <td>
                <Link href="/guider/styr-varmvattenberedaren-med-shelly">Styr beredaren</Link>
              </td>
            </tr>
            <tr>
              <td>Elbil</td>
              <td>Beror på körsträckan – ofta flera tusen kWh om året</td>
              <td>
                <Link href="/guider/ladda-elbilen-smart-utan-tibber">Ladda smart</Link>
              </td>
            </tr>
            <tr>
              <td>Spabad</td>
              <td>Runt 2 200–2 500 kWh om året enligt mätningar hos RISE</td>
              <td>
                <Link href="/guider/spabad-elkostnad">Spabad elkostnad</Link>
              </td>
            </tr>
            <tr>
              <td>Torktumlare</td>
              <td>1,5–3 kWh per torkning</td>
              <td>Häng tvätten när det går</td>
            </tr>
            <tr>
              <td>Frys</td>
              <td>Ny: runt 250 kWh om året. Tio år gammal: 400–500 kWh</td>
              <td>Byt en gammal frys</td>
            </tr>
            <tr>
              <td>Disk och tvätt</td>
              <td>0,5–1 kWh per eco-program</td>
              <td>Kör fulla maskiner</td>
            </tr>
            <tr>
              <td>Standby</td>
              <td>Runt 5 procent av hushållets el</td>
              <td>Se nedan</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        Siffror för dusch, torktumlare, frys, disk, tvätt och standby: Energimyndigheten. Spabad: RISE, via vår guide.
      </p>

      <h2>Standby: de små tjuvarna</h2>
      <p>
        Energimyndigheten anger att runt fem procent av ett hushålls el går till apparater i viloläge. Det är saker som
        tv, mediaboxar, spelkonsoler, skrivare, gamla laddare och datorer som aldrig stängs av. Var för sig drar de lite,
        men de står på dygnet runt.
      </p>
      <p>Så hittar du dem:</p>
      <ol>
        <li>
          Läs av elmätaren eller appen på natten när allt är &quot;avstängt&quot;. Det du ser är husets grundlast.
        </li>
        <li>Mät misstänkta apparater med ett smart uttag med energimätning.</li>
        <li>Sätt en grenkontakt med strömbrytare på tv-hörnan och kontoret, eller styr dem med ett smart uttag.</li>
      </ol>
      <Products ids={["tapo-p110", "shelly-plug-s-gen3"]} />

      <h2>Hitta elslukarna i ditt eget hus</h2>
      <p>
        Det bästa sättet är att mäta hela huset. Med en HAN-läsare på elmätaren ser du förbrukningen i realtid, och kan
        slå av och på saker och se vad som händer.{" "}
        <Link href="/guider/mat-din-elforbrukning">Så mäter du elförbrukningen</Link>. Titta också efter:
      </p>
      <ul>
        <li>
          <strong>Elpatronen</strong> i värmepumpen eller ackumulatortanken. Går den in ofta kan något vara fel inställt.{" "}
          <Link href="/guider/stall-in-varmekurvan-nibe">Så ställer du in värmekurvan</Link>.
        </li>
        <li>
          <strong>Golvvärme</strong> i badrum och hall som står på hela året.{" "}
          <Link href="/guider/uppkopplade-golvtermostater">Styr golvvärmen</Link>.
        </li>
        <li>
          <strong>Motorvärmare och kupévärmare</strong> som står på hela natten i stället för med timer.
        </li>
        <li>
          <strong>En andra frys eller kyl</strong> i garaget som mest står tom.
        </li>
      </ul>
      <p>
        När du vet vad som drar mest vet du också var du ska börja. Se{" "}
        <Link href="/guider/spara-el-i-villan">20 sätt att spara el i villan</Link> och{" "}
        <Link href="/guider/elforbrukning-villa">hur mycket el en villa drar</Link>.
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
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/tester/">Energimyndighetens tester</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Vad drar mest el i hemmet?",
            a: "I en villa med elvärme är det uppvärmningen, följt av varmvattnet. Har du elbil, spabad eller pool kan de också vara stora poster. Hushållsapparater som lampor och tv drar betydligt mindre.",
          },
          {
            q: "Hur mycket el drar standby?",
            a: "Energimyndigheten anger att runt fem procent av ett hushålls el går till apparater i viloläge. Mät husets grundlast på natten för att se hur mycket det är hos dig.",
          },
          {
            q: "Hur mäter jag vad en apparat drar?",
            a: "Koppla in den via ett smart uttag med energimätning och låt det sitta ett dygn eller en vecka. För fast anslutna saker, som värmepump och varmvattenberedare, behövs en mätare i elcentralen eller en HAN-läsare på elmätaren.",
          },
        ]}
      />
    </ArticlePage>
  );
}
