import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("termostat-element-siffror");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>Siffrorna på termostaten till elementet är inte effekt eller hastighet – de motsvarar en
        rumstemperatur.</strong> På en vanlig termostat till vattenburna radiatorer betyder 3 ungefär 20 grader. Varje steg
        upp eller ner ändrar temperaturen med ungefär tre grader. Att vrida upp till 5 får alltså inte rummet att bli varmt
        snabbare – bara varmare till slut.
      </p>

      <h2>Vad betyder 1, 2, 3, 4 och 5?</h2>
      <p>Så här anger Danfoss det för sina radiatortermostater:</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Inställning</th>
              <th>Ungefärlig rumstemperatur</th>
              <th>Passar</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>❄ (snöflinga/frostskydd)</td><td>7–8 °C</td><td>När du är bortrest länge</td></tr>
            <tr><td>1</td><td>13 °C</td><td>Förråd, oanvända rum</td></tr>
            <tr><td>2</td><td>17 °C</td><td>Sovrum</td></tr>
            <tr><td>3</td><td>20 °C</td><td>Vardagsrum</td></tr>
            <tr><td>4</td><td>23 °C</td><td>Badrum</td></tr>
            <tr><td>5</td><td>26 °C</td><td>Sällan motiverat</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Värdena är ungefärliga. Hur varmt det faktiskt blir beror på rummet, elementets storlek och hur varmt vatten
        värmesystemet skickar ut. Andra tillverkare har liknande skalor men inte exakt samma – kontrollera din modell.
      </p>

      <h2>Vrid inte upp för att det ska gå fortare</h2>
      <p>
        Termostaten öppnar och stänger för det varma vattnet tills rummet har rätt temperatur. Står den på 5 slutar den
        inte förrän rummet är runt 26 grader. Glömmer du att vrida tillbaka får du ett onödigt varmt rum – och med elvärme
        eller värmepump betyder det högre elräkning. Enligt Energimyndigheten minskar energin för uppvärmning med ungefär
        fem procent för varje grad du sänker.
      </p>

      <h2>Så får termostaten jobba rätt</h2>
      <ul>
        <li>
          <strong>Täck inte över den.</strong> Danfoss påpekar att termostaten måste kunna känna av rumstemperaturen.
          Sitter den bakom tjocka gardiner eller möbler behöver du en termostat med fjärrgivare. Energimyndigheten
          råder dig också att inte ställa möbler framför element och termostater.
        </li>
        <li>
          <strong>Låt gratisvärmen räknas.</strong> Sol, lampor, tv och människor värmer rummet. Termostaten stänger då
          av elementet av sig själv.
        </li>
        <li>
          <strong>Med värmepump: öppna termostaterna.</strong> Har du värmepump ska värmekurvan sköta temperaturen, och
          termostaterna i de vanliga rummen stå öppna. Stryper du dem för att det är för varmt bör du i stället sänka
          kurvan.{" "}
          <Link href="/guider/stall-in-varmekurvan-nibe">Ställ in värmekurvan</Link>.
        </li>
      </ul>
      <Callout title="Elelement med siffror?" tone="butter">
        <p>
          Har du ett direktverkande elelement med ett vred märkt 1–5 eller 1–9 är skalan tillverkarens egen och betyder
          inte samma grader. Ofta är det ett relativt läge snarare än en exakt temperatur. Mät med en termometer och justera
          efter det.{" "}
          <Link href="/guider/smarta-elementtermostater">Smarta termostater för elelement</Link>.
        </p>
      </Callout>

      <h2>Smarta radiatortermostater</h2>
      <p>
        En smart radiatortermostat ställs in i grader i stället för siffror, och kan sänka automatiskt när ingen är hemma
        eller på natten. <Link href="/guider/nattsankning-lonar-det-sig">Lönar sig nattsänkning?</Link>
      </p>
      <Products ids={["tado-x-radiator", "netatmo-valves", "aqara-e1"]} />

      <h2>Källor</h2>
      <ul>
        <li>
          Danfoss:{" "}
          <a href="https://assets.danfoss.com/documents/52798/BC076586407050da-000101.pdf">
            Danfoss radiatortermostater – inställningstabell
          </a>{" "}
          (på danska)
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/hushall/spara-energi-enkla-tips/">
            Spara energi – enkla tips
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Vad betyder 3 på elementets termostat?",
            a: "På en Danfoss radiatortermostat motsvarar 3 ungefär 20 °C i rummet. Varje steg upp eller ner ändrar ungefär 3 grader.",
          },
          {
            q: "Blir det varmare snabbare om jag vrider upp till 5?",
            a: "Nej. Termostaten öppnar lika mycket oavsett. Inställningen avgör bara vid vilken temperatur den stänger.",
          },
          {
            q: "Vad betyder snöflingan på termostaten?",
            a: "Det är frostskydd. Danfoss anger att termostaten då håller rummet runt 7–8 °C.",
          },
        ]}
      />
    </ArticlePage>
  );
}
