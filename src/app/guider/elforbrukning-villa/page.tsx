import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("elforbrukning-villa");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          En villas elförbrukning är summan av el till uppvärmning, varmvatten och hushållsel – och den kan skilja flera
          gånger mellan två hus av samma storlek.
        </strong>{" "}
        Ett hus med direktverkande el drar mycket mer än ett med bergvärme eller fjärrvärme, och en elbil eller ett spabad
        lägger till tusentals kWh om året. Därför finns det inget enskilt &quot;normalt&quot; värde. Här är vad som avgör
        förbrukningen, hur du tar reda på din egen och hur du ser om den är hög.
      </p>

      <h2>Det här avgör hur mycket el villan drar</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Faktor</th>
              <th>Påverkan</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Uppvärmningssätt</td>
              <td>
                Störst. Direktverkande el och elpanna gör att nästan all värme blir el. En värmepump ger flera kWh värme per
                kWh el. Med fjärrvärme, pellets eller ved syns värmen inte alls på elräkningen.
              </td>
            </tr>
            <tr>
              <td>Husets storlek, ålder och isolering</td>
              <td>Ett stort, äldre och dragigt hus behöver mer värme</td>
            </tr>
            <tr>
              <td>Var i landet</td>
              <td>Kallare klimat ger längre eldningssäsong</td>
            </tr>
            <tr>
              <td>Inomhustemperatur</td>
              <td>Runt fem procent av värmeenergin per grad, enligt Energimyndigheten</td>
            </tr>
            <tr>
              <td>Antal personer</td>
              <td>Mer varmvatten, tvätt och matlagning</td>
            </tr>
            <tr>
              <td>Elbil, spabad, pool, bastu</td>
              <td>
                Kan vara de största enskilda posterna efter värmen. Ett spabad drar runt 2 200–2 500 kWh om året enligt
                mätningar hos RISE – se <Link href="/guider/spabad-elkostnad">spabad elkostnad</Link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Ett verkligt exempel</h2>
      <p>
        Martin, som testar produkterna på Smartstyra, bor i en villa på 175 kvadratmeter från 70-talet med solceller och
        kvartsprisavtal. Huset använder ungefär 24 000 kWh om året. Det säger inte att din förbrukning ska vara likadan,
        men det visar storleksordningen för en villa av den storleken och åldern.
      </p>

      <h2>Så tar du reda på din egen förbrukning</h2>
      <ul>
        <li>
          <strong>Nätbolagets Mina sidor.</strong> Där ser du förbrukningen per månad, ofta per timme eller kvart, flera år
          bakåt. Det är det bästa underlaget.
        </li>
        <li>
          <strong>Elfakturan.</strong> Visar månadens förbrukning och ofta en jämförelse med samma månad i fjol.
        </li>
        <li>
          <strong>Energideklarationen.</strong> Har huset en energideklaration står husets energiprestanda där, i kWh per
          kvadratmeter och år. Den finns hos Boverket.
        </li>
        <li>
          <strong>Mät i realtid.</strong> En HAN-läsare på elmätaren visar vad huset drar just nu.{" "}
          <Link href="/guider/mat-din-elforbrukning">Så mäter du förbrukningen</Link>.
        </li>
      </ul>

      <Callout title="Så ser du om din förbrukning är hög">
        <p>
          Jämför dig hellre med dig själv än med grannen. Ta förbrukningen för samma månad år efter år. Gick den upp utan
          att något ändrats? Då kan det vara en elpatron som går i onödan, en värmepump som behöver service eller en
          frys som börjat dra mer.
        </p>
        <p>
          Räkna också fram nyckeltalet kWh per kvadratmeter: 24 000 kWh delat på 175 m² är 137 kWh per m². Jämför med
          energideklarationen för ditt eget hus.
        </p>
        <p>
          Titta på förbrukningen en sommarmånad, när värmen står still. Den visar ungefär hur mycket hushållsel och
          varmvatten du har. Allt därutöver på vintern är i stort sett värme.
        </p>
      </Callout>

      <h2>Vintern drar mest</h2>
      <p>
        I ett elvärmt hus kan en kall vintermånad dra flera gånger mer än en sommarmånad. Det är också då elpriset ofta är
        som högst – i vinter har snittpriset i elområde 3 och 4 legat över 1,50 kronor per kWh.{" "}
        <Link href="/guider/varfor-ar-elpriset-hogt">Läs varför elpriset är så högt</Link>. Därför är det vintern du ska
        fokusera på när du vill sänka räkningen.
      </p>

      <h2>Så sänker du förbrukningen</h2>
      <ol>
        <li>
          Börja med värmen: <Link href="/guider/sanka-temperaturen-inomhus">sänk temperaturen</Link> och ställ in
          värmepumpen rätt.
        </li>
        <li>
          Leta upp elslukarna: <Link href="/guider/vad-drar-mest-el">vad drar mest el i hemmet</Link>.
        </li>
        <li>
          Gå igenom <Link href="/guider/spara-el-i-villan">20 sätt att spara el i villan</Link>.
        </li>
        <li>
          Få en plan för just ditt hus i <Link href="/ditt-hus">elplanen</Link>.
        </li>
      </ol>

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
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/">
            Husguiden
          </a>
        </li>
        <li>
          Boverket:{" "}
          <a href="https://www.boverket.se/sv/energideklaration/">Energideklaration</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur mycket el drar en villa per år?",
            a: "Det beror framför allt på uppvärmningen. Ett hus med fjärrvärme drar bara hushållsel och ibland varmvatten, medan ett hus med direktverkande el kan dra flera gånger mer. Jämför helst med din egen förbrukning år för år och med husets energideklaration.",
          },
          {
            q: "Var ser jag min elförbrukning?",
            a: "På nätbolagets Mina sidor, ofta per timme eller kvart. Där kan du också ladda ner förbrukningen och använda den i kvartspriskalkylatorn.",
          },
          {
            q: "Varför har min förbrukning ökat?",
            a: "Vanliga orsaker är en kallare vinter, en elpatron som går in för ofta, en värmepump som behöver service, nya apparater eller fler personer i hushållet. Jämför samma månad år för år för att se vad som ändrats.",
          },
        ]}
      />
    </ArticlePage>
  );
}
