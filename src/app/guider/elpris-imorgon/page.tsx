import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("elpris-imorgon");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>Morgondagens elpris bestäms vid lunch dagen innan.</strong> Elbörsen Nord Pool tar emot bud fram till
        klockan 12.00, och priserna offentliggörs enligt Nord Pool vanligtvis klockan 12.45 eller något senare. Efter
        det kan du se priset för varje kvart nästa dygn – och planera tvätt, laddning och uppvärmning efter det.
      </p>
      <p>
        Se dagens och morgondagens pris för ditt elområde på vår <Link href="/elpris">elprissida</Link>.
      </p>

      <h2>Så sätts morgondagens elpris</h2>
      <ol>
        <li>
          <strong>Före klockan 12.00:</strong> elproducenter och elhandlare lägger bud på hur mycket el de vill sälja och
          köpa för varje del av nästa dygn.
        </li>
        <li>
          <strong>Matchning:</strong> buden matchas i den gemensamma europeiska day-ahead-marknaden. Priset sätts där
          utbud och efterfrågan möts, med hänsyn till hur mycket el som kan föras mellan områdena.
        </li>
        <li>
          <strong>Vid 12.45 eller senare:</strong> priserna publiceras. Sedan oktober 2025 sätts priset per kvart
          i stället för per timme. <Link href="/guider/kvartspris">Läs om kvartspris</Link>.
        </li>
      </ol>
      <p>
        Nord Pool anger tiderna i CET, som är svensk tid. Ibland blir publiceringen försenad, till exempel vid tekniska
        problem – då kommer priserna senare under eftermiddagen.
      </p>

      <h2>Var ser jag morgondagens elpris?</h2>
      <ul>
        <li>
          <strong>Din elhandlares app.</strong> De flesta elhandlare med timpris eller kvartspris visar morgondagens pris
          när det har publicerats.
        </li>
        <li>
          <strong>Vår elprissida.</strong> <Link href="/elpris">smartstyra.se/elpris</Link> visar spotpriset per
          elområde. Varje område har också en egen sida med morgondagens pris timme för timme:{" "}
          <Link href="/elpris/se1">SE1</Link>, <Link href="/elpris/se2">SE2</Link>,{" "}
          <Link href="/elpris/se3">SE3</Link> och <Link href="/elpris/se4">SE4</Link>.
        </li>
        <li>
          <strong>Nord Pool.</strong> Börsens egen webbplats visar priserna för alla områden.
        </li>
      </ul>
      <Callout title="Tänk på: spotpriset är inte hela priset" tone="clay">
        <p>
          Priset du ser hos Nord Pool är spotpriset utan moms. Till det kommer elhandlarens påslag, nätavgift,
          energiskatt och 25 procent moms.{" "}
          <Link href="/guider/hur-mycket-av-elrakningen-ar-skatt">Så stor del av priset är skatt</Link>.
        </p>
      </Callout>

      <h2>Varför skiljer sig priset mellan elområdena?</h2>
      <p>
        Sverige är indelat i fyra elområden. När ledningarna mellan norr och söder är fullt utnyttjade kan priset i södra
        Sverige bli mycket högre än i norr.{" "}
        <Link href="/guider/elomraden-se1-se4">Elområden SE1–SE4 förklarade</Link>.
      </p>

      <h2>Använd morgondagens pris – automatiskt</h2>
      <p>
        Att kolla priset varje eftermiddag och komma ihåg att starta diskmaskinen vid rätt tid håller sällan i längden.
        Det som fungerar är att låta prylarna göra det själva:
      </p>
      <ul>
        <li>
          <Link href="/guider/shelly-elpris-utan-home-assistant">Shelly kan slå av och på efter elpriset</Link>, utan
          Home Assistant.
        </li>
        <li>
          <Link href="/guider/styr-bergvarmepumpen-efter-elpriset">Värmepumpen kan styra efter elpriset</Link> med
          tillverkarens egen funktion.
        </li>
        <li>
          <Link href="/guider/ladda-elbilen-smart-utan-tibber">Elbilen kan laddas de billigaste timmarna</Link>.
        </li>
        <li>
          <Link href="/guider/flytta-elforbrukningen-till-billiga-timmar">Mer om att flytta förbrukningen</Link>.
        </li>
      </ul>

      <h2>Källor</h2>
      <ul>
        <li>
          Nord Pool: <a href="https://www.nordpoolgroup.com/en/the-power-market/Day-ahead-market/">Day-ahead market</a>
        </li>
        <li>
          Nord Pool:{" "}
          <a href="https://www.nordpoolgroup.com/en/trading/transition-to-15-minute-market-time-unit-mtu/">
            Transition to 15-minute Market Time Unit
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "När kommer morgondagens elpris?",
            a: "Nord Pool publicerar priserna vanligtvis klockan 12.45 eller något senare, svensk tid, dagen innan.",
          },
          {
            q: "Varför syns inte morgondagens pris i appen?",
            a: "Om klockan är före cirka 13 är priserna oftast inte publicerade än. Ibland blir publiceringen försenad, och vissa appar uppdaterar en stund efter att börsen har publicerat.",
          },
          {
            q: "Är morgondagens elpris med moms?",
            a: "Nej, spotpriset från Nord Pool är utan moms, påslag, nätavgift och energiskatt. Det du betalar per kWh är betydligt mer.",
          },
        ]}
      />
    </ArticlePage>
  );
}
