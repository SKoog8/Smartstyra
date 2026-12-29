import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("vad-drar-mest-el-hemma");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>I ett elvärmt hus är det nästan alltid uppvärmningen som drar mest el – långt mer än alla apparater
        tillsammans.</strong> Därefter kommer varmvattnet. Först efter det kommer torktumlaren, frysen, spisen och resten.
        Vill du sänka elräkningen ska du alltså börja med värmen, inte med att dra ur laddaren till mobilen.
      </p>

      <h2>Värmen först: så stor skillnad är det</h2>
      <p>
        Energimarknadsbyrån räknar med att en villa med elvärme använder ungefär 20 000 kWh om året, och en villa utan
        elvärme ungefär 5 000 kWh. Skillnaden – runt 15 000 kWh – är i stort sett uppvärmning och varmvatten.{" "}
        <Link href="/guider/normal-elforbrukning-villa">Normal elförbrukning i villa</Link>.
      </p>

      <h2>Hushållsapparaterna: Energimyndighetens siffror</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Apparat</th>
              <th>Förbrukning enligt Energimyndigheten</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Dusch, 5 minuter (10 liter/minut)</td><td>1,25–1,50 kWh per dusch</td></tr>
            <tr><td><Link href="/guider/torktumlare-varmepump-eller-kondens">Torktumlare</Link></td><td>1,5–3 kWh per torkprogram</td></tr>
            <tr><td>Tvättmaskin, Eco-program</td><td>0,5–1 kWh per tvätt</td></tr>
            <tr><td>Diskmaskin, Eco-program</td><td>0,5–1 kWh per disk</td></tr>
            <tr><td>Ny frys</td><td>cirka 250 kWh per år</td></tr>
            <tr><td>Tio år gammal frys</td><td>cirka 400–500 kWh per år</td></tr>
            <tr><td>Standby</td><td>cirka 5 procent av hushållets el</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Duschen är med eftersom det är elen som värmer vattnet – i ett hus med elberedare eller värmepump syns varje dusch
        på elräkningen. <Link href="/guider/vad-kostar-en-dusch-och-en-tvatt">Vad kostar en dusch och en tvätt?</Link>
      </p>
      <Callout title="Räkneexempel: en familjs vecka" tone="butter">
        <p>
          Antag fyra duschar om dagen à 1,4 kWh, fem tvättar och fem torkprogram à 2 kWh i veckan. Duscharna blir 4 × 1,4 ×
          7 ≈ 39 kWh, tvättarna 5 × 0,75 ≈ 4 kWh och torktumlaren 5 × 2 = 10 kWh. Totalt cirka 53 kWh i veckan, eller
          omkring 130 kr vid 2,50 kr/kWh. Antalet och priset är antaganden – duschen är den stora posten.
        </p>
      </Callout>

      <h2>Mät dina egna apparater</h2>
      <p>
        Siffrorna ovan är genomsnitt. Vill du veta vad just din frys eller ditt akvarium drar kan du sätta en smart
        kontakt med energimätning mellan uttaget och apparaten, låta den sitta en vecka och läsa av. Effekten i watt × antal
        timmar ger förbrukningen. <Link href="/guider/mat-din-elforbrukning">Så mäter du elförbrukningen</Link>.
      </p>
      <Products ids={["tapo-p110", "shelly-plug-s-gen3"]} />
      <p>
        En smart kontakt passar för apparater som drar upp till uttagets märkeffekt. Element, torktumlare och andra stora
        förbrukare ska inte kopplas via en smart kontakt om inte både kontakten och tillverkaren av apparaten tillåter det.
      </p>

      <h2>Det som sparar mest</h2>
      <ol>
        <li>
          <strong>Sänk värmen en grad.</strong> Ungefär fem procent mindre energi till uppvärmning, enligt
          Energimyndigheten.{" "}
          <Link href="/guider/hogt-elpris-sank-elrakningen">Fler sätt att sänka elräkningen</Link>.
        </li>
        <li>
          <strong>Duscha kortare.</strong> Halverad duschtid halverar el och vatten.
        </li>
        <li>
          <strong>Häng tvätten.</strong> Energimyndigheten skriver att torktumlaren använder två till tre gånger mer energi
          än tvättmaskinen.
        </li>
        <li>
          <strong>Byt gammal frys.</strong> En tio år gammal frys kan dra dubbelt så mycket som en ny.
        </li>
        <li>
          <strong>Kör de stora förbrukarna när elen är billig.</strong>{" "}
          <Link href="/guider/flytta-elforbrukningen-till-billiga-timmar">Flytta förbrukningen</Link>.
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
          Energimarknadsbyrån:{" "}
          <a href="https://www.energimarknadsbyran.se/el/dina-elavtal-och-kostnader/elhandelsavtalet/elforbrukning/normal-elforbrukning-och-elkostnad-for-villa/">
            Normal elförbrukning och elkostnad för villa
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Vad drar mest el i ett hus?",
            a: "Uppvärmningen, om huset värms med el eller värmepump. Därefter varmvattnet. Hushållsapparaterna drar betydligt mindre tillsammans.",
          },
          {
            q: "Hur mycket el drar en torktumlare?",
            a: "Enligt Energimyndigheten 1,5–3 kWh per torkprogram, beroende på ålder och energiklass. Det är två till tre gånger mer än tvättmaskinen.",
          },
          {
            q: "Hur mycket el går till standby?",
            a: "Enligt Energimyndigheten cirka 5 procent av ett hushålls elanvändning.",
          },
        ]}
      />
    </ArticlePage>
  );
}
