import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("elpatron-gar-hela-tiden");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>Elpatronen – i manualerna ofta kallad tillsats eller eltillskott – hjälper värmepumpen när den inte
        klarar hela värmebehovet själv.</strong> Den ger en kilowattimme värme per kilowattimme el, medan kompressorn ger
        flera. Går den mycket blir elräkningen hög. Ibland är det helt normalt, ibland beror det på en inställning du kan
        ändra.
      </p>

      <h2>När är det normalt att elpatronen går?</h2>
      <p>
        IVT förklarar att en värmepump kan dimensioneras för att täcka husets behov till något lägre grad än toppeffekten,
        och då behöver tillsats den tid på året då det är som kallast. Det är vanligt, eftersom en pump som klarar de
        kallaste dagarna själv blir dyrare. Tillsatsen hjälper också till vid extra varmvatten och vid nöddrift. Under en
        köldknäpp kan det alltså vara normalt att elpatronen går en hel del.
      </p>

      <h2>Vanliga orsaker – och vad du kan göra</h2>
      <ol>
        <li>
          <strong>Värmekurvan är för hög.</strong> Ju varmare vatten pumpen ska leverera, desto oftare behövs tillsats.
          IVT skriver att du alltid ska välja så låg temperaturinställning som möjligt för varmvatten och värme. Sänk
          kurvan i små steg.{" "}
          <Link href="/guider/stall-in-varmekurvan-nibe">NIBE</Link>,{" "}
          <Link href="/guider/stall-in-varmekurvan-ivt">IVT</Link>,{" "}
          <Link href="/guider/stall-in-varmekurvan-thermia">Thermia</Link>,{" "}
          <Link href="/guider/stall-in-varmekurvan-ctc">CTC</Link>.
        </li>
        <li>
          <strong>Extra varmvatten är påslaget.</strong> IVT skriver att inställningar som extra varmvatten leder till att
          elektriskt tillskott aktiveras. På NIBE heter det till exempel ”Mer varmvatten”. Stäng av det när det inte
          behövs.
        </li>
        <li>
          <strong>Pumpen står i fel driftläge.</strong> NIBE:s pumpar har driftläget ”Endast tillsats”, där kompressorn inte
          används alls. NIBE varnar att det ger högre driftkostnad. Kontrollera att driftläget är ”Auto”.
        </li>
        <li>
          <strong>Pumpen står i reservläge eller har larm.</strong> Vid driftstörning kan pumpen gå i reservläge, där
          tillsatsen gör jobbet. På NIBE lyser statuslampan gult i reservläget. Kontrollera displayen efter larm och kontakta
          installatören. Vad koden betyder står i guiderna om{" "}
          <Link href="/guider/nibe-larm-och-felkoder">NIBE:s larm och felkoder</Link> och{" "}
          <Link href="/guider/thermia-ivt-larm-och-felkoder">larm på Thermia och IVT</Link>.
        </li>
        <li>
          <strong>Du har höjt temperaturen snabbt.</strong> Höjer du flera grader på en gång, eller efter en lång
          nattsänkning, kan pumpen behöva hjälp för att komma ikapp.{" "}
          <Link href="/guider/nattsankning-lonar-det-sig">Därför ska nattsänkningen vara liten</Link>.
        </li>
        <li>
          <strong>Luft-vattenpump och avfrostning.</strong> En luftvärmepump frostar av utedelen med jämna mellanrum. Det
          tar energi, men ska inte få elpatronen att gå hela tiden.{" "}
          <Link href="/guider/avfrostning-varmepump">Läs om avfrostning</Link>.
        </li>
      </ol>

      <p>
        Har du en frånluftsvärmepump finns det fler orsaker, till exempel filtret och ventilationen. Dem går vi igenom i{" "}
        <Link href="/guider/franluftsvarmepump-drar-mycket-el">därför drar frånluftsvärmepumpen mycket el</Link>.
      </p>

      <h2>Gradminuter: därför startar tillsatsen</h2>
      <p>
        NIBE:s pumpar använder gradminuter (GM) för att avgöra när kompressor och tillsats ska starta. NIBE beskriver
        gradminuter som ett mått på husets aktuella värmebehov. När behovet växer startar först kompressorn, och om det
        fortsätter växa startar tillsatsen. Inställningen ”Relativ GM start tillsats” anger hur mycket större underskottet
        ska vara innan tillsatsen får starta.
      </p>
      <Callout title="Ändra inte gradminuterna själv" tone="clay">
        <p>
          Gradminutinställningarna ligger i installatörsmenyn. Ändras de fel kan huset bli kallt eller kompressorn starta
          för ofta – NIBE varnar för både ojämn inomhustemperatur och ökat slitage. Låt installatören titta på dem om du
          misstänker att tillsatsen startar för tidigt.
        </p>
      </Callout>

      <h2>Så ser du hur mycket elpatronen går</h2>
      <p>
        De flesta moderna pumpar visar driftstatistik i displayen eller appen: drifttid och energi för kompressor och
        tillsats var för sig. Jämför ett par kalla dygn. Om tillsatsen har gått nästan lika länge som kompressorn, och det
        inte är extremt kallt, är något fel. Du kan också följa husets totala förbrukning med en energimätare.{" "}
        <Link href="/guider/mat-din-elforbrukning">Så mäter du elförbrukningen</Link>.
      </p>

      <h2>Begränsa tillsatsen när elen är dyr</h2>
      <p>
        Flera pumpar kan styra tillsatsen efter elpriset eller blockera den vid vissa tider. NIBE:s S-serie har till
        exempel tariffstyrning av tillsatsen. Var försiktig: blockerar du tillsatsen helt kan det bli kallt eller lite
        varmvatten under en köldknäpp – NIBE påpekar just det.{" "}
        <Link href="/guider/styr-bergvarmepumpen-efter-elpriset">Styr värmepumpen efter elpriset</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          NIBE:{" "}
          <a href="https://assetstore.nibe.se/hcms/v2.3/entity/document/875061/storage/ODc1MDYxLzAvbWFzdGVy">
            Installatörshandbok NIBE S1256
          </a>{" "}
          (driftläge, reservläge, gradminuter)
        </li>
        <li>
          IVT:{" "}
          <a href="https://vvs.teamwahlin.se/wp-content/uploads/2022/10/Agarmanual-IVT-Geo-600-C.pdf">
            Användarhandledning Geo 600C
          </a>{" "}
          (tillskott)
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Varför går elpatronen hela tiden?",
            a: "Vanliga orsaker är för hög värmekurva, extra varmvatten påslaget, fel driftläge, reservläge efter ett larm eller att det är mycket kallt och pumpen är dimensionerad för att behöva tillsats då.",
          },
          {
            q: "Är det normalt att elpatronen går när det är kallt?",
            a: "Ja, om pumpen är dimensionerad för att inte täcka hela behovet de kallaste dagarna. IVT beskriver det som ett vanligt sätt att dimensionera.",
          },
          {
            q: "Kan jag stänga av elpatronen?",
            a: "Det går i många pumpar, men då kan du få för lite värme och varmvatten. NIBE varnar för just det. Sänk hellre kurvan och stäng av extra varmvatten.",
          },
        ]}
      />
    </ArticlePage>
  );
}
