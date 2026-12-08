import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("elomraden-se1-se4");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>Ett elområde är en del av landet där elen har samma pris på elbörsen. Sverige är indelat i fyra: SE1
        (Luleå), SE2 (Sundsvall), SE3 (Stockholm) och SE4 (Malmö).</strong> Vilket du tillhör avgör ditt spotpris,
        och skillnaden kan vara stor – en dyr vinterdag kan elen i Skåne kosta flera gånger mer än i Norrbotten. Så
        här hänger det ihop, och vad det betyder för din elräkning.
      </p>

      <h2>Varför har Sverige fyra elområden?</h2>
      <p>
        Det mesta av elen produceras i norr, i vattenkraft och vindkraft, medan det mesta används i söder. Elen förs
        söderut i stamnätet, men ledningarna har en gräns för hur mycket de klarar. Där de stora begränsningarna
        finns – flaskhalsarna – går gränserna mellan elområdena.
      </p>
      <p>
        Indelningen infördes 2011. Tidigare hade Sverige begränsat exporten för att skydda driftsäkerheten, och EU
        ansåg att det stred mot konkurrensreglerna eftersom svenska kunder prioriterades framför utländska. Med
        elområden syns i stället bristen i priset: där elen inte räcker blir den dyrare.
      </p>

      <h2>Vilket elområde bor jag i?</h2>
      <ul>
        <li>
          <strong>SE1 Luleå:</strong> norra Norrland. <Link href="/elpris/se1">Elpris SE1 idag</Link>.
        </li>
        <li>
          <strong>SE2 Sundsvall:</strong> södra Norrland och delar av norra Svealand.{" "}
          <Link href="/elpris/se2">Elpris SE2 idag</Link>.
        </li>
        <li>
          <strong>SE3 Stockholm:</strong> större delen av Svealand och Götaland, med Stockholm och Göteborg.{" "}
          <Link href="/elpris/se3">Elpris SE3 idag</Link>.
        </li>
        <li>
          <strong>SE4 Malmö:</strong> Skåne och de sydligaste delarna av Götaland.{" "}
          <Link href="/elpris/se4">Elpris SE4 idag</Link>.
        </li>
      </ul>
      <p>
        Gränserna följer inte läns- eller kommungränser exakt. Det säkraste är att titta på elfakturan, där elområdet
        står, eller använda Konsumenternas energimarknadsbyrås sökfunktion med ditt postnummer. Du kan inte välja
        elområde – det bestäms av var bostaden ligger.
      </p>

      <h2>Varför är elen dyrast i söder?</h2>
      <p>
        Södra Sverige producerar mindre el än det använder och får importera från norr och från grannländerna. När
        ledningarna från norr är fullt utnyttjade sätts priset i SE3 och SE4 i stället av vad elen kostar söderut – i
        Danmark, Tyskland och Polen. Där kommer en stor del av elen från gaskraft när det blåser lite, och då slår
        höga gaspriser igenom även i Skåne.
      </p>
      <p>
        Det är därför SE4 historiskt oftast har det högsta priset, men skillnaden varierar. En blåsig dag med mycket
        vindkraft kan priset vara nästan detsamma i hela landet. En kall och vindstilla dag kan skillnaden bli stor.
      </p>
      <Callout title="Räkneexempel: samma hus, olika elområden" tone="butter">
        <p>
          Antag att en villa använder 2 500 kWh i en kall månad, och att månadens medelpris är 0,50 kr/kWh i SE2 och
          2,00 kr/kWh i SE4. Elpriset blir då 2 500 × 0,50 = 1 250 kr i SE2 och 2 500 × 2,00 = 5 000 kr i SE4, före
          påslag, elnät, energiskatt och moms. Siffrorna är antaganden – se de verkliga månadssnitten i{" "}
          <Link href="/elpris/historik">elprishistoriken</Link>.
        </p>
      </Callout>

      <h2>Skiljer sig skatten också?</h2>
      <p>
        Energiskatten på el är 36 öre per kWh exklusive moms 2026, cirka 45 öre med moms. I vissa kommuner i norra
        Sverige är den 9,6 öre lägre. Det följer kommunerna och inte elområdena, så kontrollera hos Skatteverket om
        det gäller dig.
      </p>

      <h2>Kommer elområdena att ändras?</h2>
      <p>
        Det utreds. Regeringen har gett Svenska kraftnät i uppdrag att analysera en ändrad indelning, och en rapport
        ska lämnas senast 29 januari 2027. Det är ett första steg i en formell översyn, så inget är bestämt.
      </p>

      <h2>Vad kan du göra om du bor i SE3 eller SE4?</h2>
      <p>
        Du kan inte flytta elområdet, men du kan påverka när du använder elen. Prisskillnaderna över dygnet är oftast
        störst i söder, så det är där det lönar sig mest att flytta förbrukning och styra automatiskt.
      </p>
      <ul>
        <li>
          <Link href="/guider/hogt-elpris-sank-elrakningen">10 sätt att sänka elräkningen när elpriset är högt</Link>
        </li>
        <li>
          <Link href="/guider/flytta-elforbrukningen-till-billiga-timmar">Så flyttar du elförbrukningen till billiga timmar</Link>
        </li>
        <li>
          <Link href="/guider/hogkostnadsskydd-el">Högkostnadsskyddet: elstödet när månadspriset går över 1,50 kr</Link>
        </li>
      </ul>

      <h2>Källor</h2>
      <ul>
        <li>
          Svenska kraftnät: <a href="https://www.svk.se/om-kraftsystemet/om-elmarknaden/elomraden/">Elområden</a>
        </li>
        <li>
          Konsumenternas energimarknadsbyrå:{" "}
          <a href="https://www.energimarknadsbyran.se/el/elmarknaden/elomraden/">Elområden</a> och{" "}
          <a href="https://www.energimarknadsbyran.se/el/elmarknaden/elomraden/vilket-elomrade-tillhor-du/">
            Vilket elområde tillhör du?
          </a>
        </li>
        <li>
          Skatteverket: <a href="https://www.skatteverket.se/foretag/skatterochavdrag/punktskatter/energiskatter/skattpael">Skatt på el</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Kan jag köpa el från ett annat elområde?",
            a: "Nej. Du kan välja vilken elhandlare du vill i hela Sverige, men priset du betalar följer elområdet där bostaden ligger.",
          },
          {
            q: "Varför är elen billig i norr när den är dyr i söder?",
            a: "Norr producerar mer el än det använder, och ledningarna söderut räcker inte alltid till. Då blir elen kvar i norr och priset hålls nere, medan söder får betala vad elen kostar i grannländerna.",
          },
          {
            q: "Vilket elområde är dyrast?",
            a: "Historiskt oftast SE4 i Skåne, följt av SE3. Skillnaden varierar från dag till dag beroende på vind, kärnkraft, vattenkraft och priserna i grannländerna.",
          },
        ]}
      />
    </ArticlePage>
  );
}
