import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import ElavtalBox from "@/components/ElavtalBox";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("fast-eller-rorligt-elpris");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>Fast elpris betyder att du betalar samma pris per kilowattimme under hela avtalstiden, oftast ett till
        tre år, medan ett rörligt pris följer elbörsen</strong> – per månad, per timme eller per kvart. När elpriset
        rusar som i vinter är det lockande att binda. Men det är inte alltid det bästa valet för en villa, särskilt
        inte om du kan styra när elen används.
      </p>

      <h2>Vilka elavtal finns?</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Avtal</th>
              <th>Så fungerar det</th>
              <th>Passar dig som</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Fast pris</td>
              <td>Samma pris per kWh under hela avtalstiden</td>
              <td>vill veta exakt vad elen kostar och har svårt att klara en dyr vintermånad</td>
            </tr>
            <tr>
              <td>Månadspris (rörligt)</td>
              <td>Månadens medelpris på elbörsen, viktat efter hur alla i elområdet använder el</td>
              <td>vill följa marknaden men inte tänka på när du använder el</td>
            </tr>
            <tr>
              <td>Kvartspris (tidigare timpris)</td>
              <td>Elbörsens pris för varje kvart du använder el</td>
              <td>kan flytta förbrukning till billiga tider, för hand eller automatiskt</td>
            </tr>
            <tr>
              <td>Mixavtal</td>
              <td>En del fast, resten rörligt</td>
              <td>vill ha lite av båda</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Sedan oktober 2025 sätts elbörsens pris per kvart, och många timprisavtal har blivit kvartsprisavtal.{" "}
        <Link href="/guider/kvartspris">Så fungerar kvartspris</Link>.
      </p>

      <h2>Vad du betalar för med fast pris</h2>
      <p>
        Ett fast pris är en försäkring. Elhandlaren köper in el för hela avtalstiden i förväg och tar betalt för att
        bära risken om priset stiger, och den kostnaden ingår i det fasta priset. Sjunker
        priset betalar du fortfarande det du har bundit.
      </p>
      <p>
        Det fasta priset som erbjuds i dag bygger på vad marknaden tror om de kommande åren just nu. Mitt i en
        pristopp brukar de förväntningarna vara höga. Binder du då låser du in den nivån – inte priset från förra
        sommaren.
      </p>

      <h2>Varför rörligt pris ofta passar en smart villa</h2>
      <p>
        Med fast pris kostar varje kilowattimme lika mycket oavsett när du använder den. Det betyder att allt du gör
        för att flytta förbrukningen – smart laddning av elbilen, styrning av varmvattenberedaren och värmepumpen –
        inte sparar en enda krona på elpriset. Med kvartspris är det tvärtom: ju mer du flyttar, desto lägre blir ditt
        snittpris jämfört med elområdets.
      </p>
      <Callout title="Räkneexempel: vad är skillnaden värd?" tone="butter">
        <p>
          Antag att villan använder 3 000 kWh en vintermånad och att du med kvartspris får ett snittpris som är
          30 öre lägre per kWh än månadspriset, för att elbil och varmvatten går på natten. Då sparar du
          3 000 × 0,30 = 900 kr den månaden. Hur mycket du kan flytta beror på huset – räkna på ditt eget med{" "}
          <Link href="/lonar-sig-kvartspris">Lönar sig kvartspris för dig?</Link>
        </p>
      </Callout>

      <h2>När fast pris är rätt val</h2>
      <ul>
        <li>Du har hög förbrukning och små marginaler, och en dyr månad skulle bli ett verkligt problem.</li>
        <li>Du kan inte eller vill inte flytta förbrukningen, till exempel med direktverkande el utan styrning.</li>
        <li>Du värdesätter att veta vad elen kostar mer än att i snitt betala så lite som möjligt.</li>
      </ul>
      <p>
        Tänk på att fast pris bara gäller själva elen. Elnätsavgiften, energiskatten och moms tillkommer som vanligt,
        och det statliga <Link href="/guider/hogkostnadsskydd-el">högkostnadsskyddet</Link> räknas på medelpriset i
        elområdet, så det betalas ut även om du har fast pris.
      </p>

      <h2>Kolla det här innan du skriver på</h2>
      <ul>
        <li>
          <strong>Brytavgift.</strong> Vad kostar det att bryta avtalet om du flyttar eller ångrar dig? Konsumenternas
          energimarknadsbyrå råder dig att kontrollera bindningstid, uppsägningstid och brytavgift innan du tackar ja.
        </li>
        <li>
          <strong>Påslag och månadsavgift.</strong> De gäller även med fast pris.
        </li>
        <li>
          <strong>Vad som händer när avtalet löper ut.</strong> Förlängs det automatiskt till sämre villkor? Lägg en
          påminnelse i kalendern.
        </li>
        <li>
          <strong>Telefonförsäljning.</strong> Ett avtal som säljs per telefon gäller först när du har godkänt det
          skriftligt.
        </li>
      </ul>
      <p>
        Vill du ha rörligt pris med appar som kan styra huset? <Link href="/elavtal">Jämför elavtalen med
        kvartspris</Link>, eller läs <Link href="/guider/sa-fungerar-tibber">hur Tibber fungerar</Link>.
      </p>

      <ElavtalBox />

      <h2>Källor</h2>
      <ul>
        <li>
          Konsumenternas energimarknadsbyrå:{" "}
          <a href="https://www.energimarknadsbyran.se/el/dina-elavtal-och-kostnader/elhandelsavtalet/valja-elavtal/">
            Välja elavtal
          </a>
        </li>
        <li>
          Energimarknadsinspektionen: <a href="https://ei.se/konsument/el/elavtal">Elavtal</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Är det smart att binda elpriset nu?",
            a: "Det beror på din ekonomi. Mitt i en pristopp är de fasta priserna ofta höga, eftersom de speglar marknadens förväntningar just nu. Binder du för att slippa oro är det ett rimligt val, men räkna inte med att det blir billigast.",
          },
          {
            q: "Kan jag byta från fast till rörligt pris?",
            a: "Ja, men bryter du ett fastprisavtal i förtid kan elhandlaren ta ut en brytavgift. Läs villkoren eller byt när avtalstiden går ut.",
          },
          {
            q: "Vad är skillnaden mellan månadspris och kvartspris?",
            a: "Med månadspris betalar du elområdets medelpris för månaden oavsett när du använder elen. Med kvartspris betalar du priset för varje kvart, så du tjänar på att använda el när den är billig.",
          },
        ]}
      />
    </ArticlePage>
  );
}
