import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("avfrostning-varmepump");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>Ryker det från utedelen, slutar innedelen blåsa eller blinkar en lampa? Oftast är det avfrostning, och det
        är helt normalt.</strong> När det är kallt och fuktigt bildas frost på utedelens värmeväxlare. Frosten gör att
        pumpen hämtar mindre värme ur luften, så pumpen smälter bort den med jämna mellanrum.
      </p>

      <h2>Så känner du igen avfrostning</h2>
      <ul>
        <li>
          <strong>Ånga eller vatten från utedelen.</strong> Panasonic förklarar att frosten som smälter under
          avfrostningen rinner ut ur utomhusdelen. Enligt Panasonic är det också normalt att utedelen avger vatten och
          ånga när det sker kondensering eller avdunstning på rören.
        </li>
        <li>
          <strong>Ingen varm luft inne en stund.</strong> Daikin skriver att det inte kommer någon varmluft ur
          inomhusenheten under avfrostning. Panasonic skriver att fläkten inne stannar tillfälligt för att undvika kallras.
        </li>
        <li>
          <strong>Blinkande lampa.</strong> På Panasonics luft-luftpumpar blinkar driftslampan och innefläkten står still
          under avfrostningen.
        </li>
        <li>
          <strong>Luft-vattenpumpar</strong> visar ofta läget i displayen. Daikin Altherma visar till exempel
          ”Avfrostnings-/oljereturläge” under aktuellt driftläge.
        </li>
      </ul>

      <h2>Varför kostar avfrostningen el?</h2>
      <p>
        För att smälta frosten behöver pumpen tillföra värme till utedelen – värme som under några minuter inte går till
        huset. Därför ger en luftvärmepump lite mindre värme per kilowattimme el när det är kallt och fuktigt. Det är en
        del av hur pumpen fungerar och inget du kan stänga av.
      </p>

      <h2>När är det inte normalt?</h2>
      <ul>
        <li>
          <strong>Utedelen är täckt av is</strong> som inte försvinner efter avfrostningen.
        </li>
        <li>
          <strong>Det har byggts upp en ishög under utedelen</strong> som når upp till den. Boverket skriver att pumpen då
          kan sluta fungera.
        </li>
        <li>
          <strong>Pumpen avfrostar mycket ofta</strong> och huset blir kallt, eller elpatronen går hela tiden.{" "}
          <Link href="/guider/elpatron-gar-hela-tiden">Därför går elpatronen</Link>.
        </li>
        <li>
          <strong>Larm i displayen.</strong>
        </li>
      </ul>
      <p>Kontakta installatören i de fallen. Det kan vara fel på avfrostningen, en givare eller dräneringen.</p>

      <h2>Det här kan du göra själv</h2>
      <ol>
        <li>
          <strong>Håll fram- och baksidan fri.</strong> Boverket skriver att utedelen inte får blockeras av löv, snö eller
          annat.
        </li>
        <li>
          <strong>Kontrollera dräneringen.</strong> För luft-vattenpumpar råder Boverket dig att se till att
          kondensvattentråget och avrinningshålen i bottenplattan inte är igensatta, och att vattnet leds bort.
        </li>
        <li>
          <strong>Bildas det ofta is under utedelen</strong> behöver smältvattnet ledas bort bättre – fråga installatören.
        </li>
      </ol>
      <Callout title="Skynda inte på avfrostningen" tone="clay">
        <p>
          Hacka inte bort is med verktyg, och spola inte varmt vatten på utedelen. Daikin varnar för att använda andra
          metoder än de tillverkaren rekommenderar för att påskynda avfrostningen, och för att spola av enheten. Lamellerna
          är tunna och skadas lätt.
        </p>
      </Callout>

      <h2>Källor</h2>
      <ul>
        <li>
          Boverket:{" "}
          <a href="https://www.boverket.se/sv/energiguiden/energirenovera-smahus/5.valja_atgarder/luftvarmepump/">
            Luftvärmepump
          </a>
        </li>
        <li>
          Panasonic:{" "}
          <a href="https://tda.panasonic-europe-service.com/docs/2z69654c9az3z2a004z6573z706466z21z1cfe1881a955adc4577596328d3b5f816bc855cc/tsn2/data/EU/CSHE9JKE/OI/812470/F566886_SE.pdf">
            Bruksanvisning CS-HE9JKE/CS-HE12JKE
          </a>
        </li>
        <li>
          Daikin:{" "}
          <a href="https://static.elongroup.se/Document/Article/590249/manual-klimatprodukter-daikin-ftxta30c2v1bwrxta30c2v1b.pdf">
            Användarens referenshandbok FTXTA30C2V1B
          </a>{" "}
          och{" "}
          <a href="https://www.daikin.se/content/dam/document-library/user%20reference%20guide/heat/Air%20to%20water%20heat%20pump%20low%20temperature/EHVZ-D6V9W_4PSV618960-1_User%20reference%20guide_Swedish.pdf">
            användarhandbok Daikin Altherma
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Varför ryker det från värmepumpens utedel?",
            a: "Oftast är det avfrostning. Frosten på värmeväxlaren smälts bort och kan avge vatten och ånga. Det är normalt.",
          },
          {
            q: "Varför slutar luftvärmepumpen blåsa ibland?",
            a: "Under avfrostning stannar innefläkten eller går mycket långsamt så att det inte blåser kall luft. Det tar några minuter.",
          },
          {
            q: "Får jag ta bort is från utedelen?",
            a: "Håll utedelen fri från snö, men hacka inte is och spola inte vatten på den. Bildas det ofta is under den, kontakta installatören.",
          },
        ]}
      />
    </ArticlePage>
  );
}
