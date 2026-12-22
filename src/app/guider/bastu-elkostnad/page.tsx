import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("bastu-elkostnad");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Bastuns elkostnad är elen som aggregatet drar för att värma upp bastun och hålla den varm medan ni badar –
          ungefär 7–9 kWh för två timmar med ett aggregat på 6 kW.
        </strong>{" "}
        Det är mycket el på kort tid, men till skillnad från ett spabad drar bastun nästan ingenting de dagar den inte
        används. Därför är det hur länge och när aggregatet är på som avgör vad den kostar dig.
      </p>

      <h2>Hur mycket el drar en bastu?</h2>
      <p>
        Bastutillverkaren Harvia har räknat på en familjebastu för tre till fyra personer, med isolerade väggar och ett
        aggregat på 6 kW som passar rummets storlek:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Användning (Harvias exempel, 6 kW)</th>
              <th>Förbrukning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Första timmen, uppvärmning</td>
              <td>4–5 kWh</td>
            </tr>
            <tr>
              <td>Andra timmen, bastubad</td>
              <td>3–4 kWh</td>
            </tr>
            <tr>
              <td>Två timmar, tre gånger i veckan</td>
              <td>1 092–1 404 kWh per år</td>
            </tr>
            <tr>
              <td>Kortare pass, tre gånger i veckan</td>
              <td>780 kWh per år</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Aggregatet går alltså inte på full effekt hela tiden. Enligt Harvia gör det det de första 30–40 minuterna, och
        därefter slår termostaten av och på så att snittet hamnar runt hälften. Energibolaget Helen i Helsingfors anger
        en liknande siffra: 8 kWh för ett bastubad på en och en halv timme.
      </p>

      <h2>Vad kostar det att basta?</h2>
      <Callout title="Räkneexempel" tone="butter">
        <p>
          Antaganden: ett bastubad drar 8 kWh och du betalar 2 kronor per kWh med elpris, nätavgift, energiskatt och moms
          inräknat. Byt mot dina egna siffror.
        </p>
        <ul>
          <li>Ett bastubad: 8 kWh × 2 kr = 16 kr</li>
          <li>En gång i veckan i ett år: 52 × 16 kr = 832 kr</li>
          <li>Tre gånger i veckan i ett år: 156 × 16 kr = 2 496 kr</li>
        </ul>
      </Callout>
      <p>
        Vad du själv betalar per kilowattimme ser du på elräkningen, eller så räknar du i{" "}
        <Link href="/kalkylator">kalkylatorn</Link>. Vill du veta vad just din bastu drar kan du jämföra timförbrukningen
        i elhandlarens app en bastukväll och en vanlig kväll. Så gör du:{" "}
        <Link href="/guider/mat-din-elforbrukning">mät din elförbrukning</Link>.
      </p>

      <h2>En del av värmen stannar i huset</h2>
      <p>
        Står bastun inne i huset läcker det mesta av värmen ut till rummen intill, skriver Harvia. Under
        uppvärmningssäsongen behöver då husets vanliga värme jobba lite mindre. Har du direktverkande el är det nästan
        ett nollsummespel på vintern. Har du värmepump är vinsten mindre, eftersom den ger samma värme med betydligt
        mindre el. På sommaren, eller om bastun står i ett eget hus på tomten, har du ingen nytta av värmen efteråt.
      </p>

      <h2>Så sänker du bastuns elkostnad</h2>
      <ol>
        <li>
          <strong>Gå in när bastun är varm.</strong> En välisolerad bastu med rätt aggregat är klar på ungefär en timme.
          Därefter kostar varje timme den står tom 3–4 kWh i exemplet ovan.
        </li>
        <li>
          <strong>Basta samtidigt.</strong> En uppvärmning för hela familjen är billigare än två samma kväll.
        </li>
        <li>
          <strong>Sänk temperaturen.</strong> Harvia anger 60–75 grader som lämpligt och skriver att det räcker med runt
          70 för ett bra bad.
        </li>
        <li>
          <strong>Håll dörren stängd.</strong> Varje gång den öppnas försvinner värme som aggregatet måste ersätta.
        </li>
        <li>
          <strong>Stapla om stenarna en gång om året.</strong> Byt ut dem som har vittrat. När luften kan cirkulera blir
          bastun varm snabbare. Följ handboken för ditt aggregat, för fel staplade stenar kan bli en brandrisk.
        </li>
        <li>
          <strong>Stäng av i tid.</strong> Ett aggregat med mycket sten kan slås av innan ni är klara, eftersom stenarna
          räcker till att torka ut rummet. Med ett litet aggregat bör det vara på tills ni har slutat kasta bad.
        </li>
      </ol>

      <h2>Rätt effekt på aggregatet</h2>
      <p>
        Ett för litet aggregat behöver lång tid på sig, och under tiden läcker värmen ut. Ett för stort värmer luften
        snabbt men hinner inte värma stenarna. Titta därför i tillverkarens tabell. Harvias Cilindro på 6,8 kW är till
        exempel gjord för 6–10 kubikmeter och modellen på 9 kW för 8–14.
      </p>
      <p>
        Glas, kakel, tegel och betong utan isolering kräver mer effekt. Harvia räknar med 1,2 extra kubikmeter för varje
        kvadratmeter sådan yta. En bastu på 6 kubikmeter med 2 kvadratmeter glas ska alltså räknas som ungefär 8,4
        kubikmeter.
      </p>

      <h2>Basta när elen är billig</h2>
      <p>
        Har du ett elavtal som följer priset per kvart eller timme spelar klockslaget roll. Skiljer det 1 krona per kWh
        mellan tidig kväll och senare på kvällen sparar du 8 kronor på ett bad som drar 8 kWh. Med fast pris, eller
        rörligt pris som räknas på månadens snitt, gör tiden ingen skillnad för elpriset. Läs mer om{" "}
        <Link href="/guider/kvartspris">kvartspris</Link>.
      </p>
      <p>
        Effekten kan vara viktigare. Ett trefasigt aggregat på 9 kW drar ungefär 13 ampere per fas när det går för fullt.
        Kör du det samtidigt som ugnen, torktumlaren och elbilsladdningen kan huvudsäkringen lösa ut. Tar ditt nätbolag
        ut <Link href="/guider/effektavgift">effektavgift</Link> kan en sådan timme dessutom höja avgiften för hela
        månaden. Låt bilen ladda när ni har bastat klart.
      </p>

      <h2>Kan man fjärrstyra bastun?</h2>
      <p>
        Ja, om aggregatet är gjort för det. Enligt Harvias handbok kräver standarden för bastuaggregat, IEC/EN
        60335-2-53, att aggregatet eller bastudörren har en säker brytare för att det ska få fjärrstyras. Säkerhetsbrytaren
        hindrar aggregatet från att värmas om till exempel en handduk har hamnat ovanpå. Dörrbrytaren gör att fjärrläget
        slås av om någon öppnar dörren.
      </p>
      <Callout title="Bygg inte en egen fjärrstart" tone="clay">
        <p>
          Koppla inte ett smart relä före aggregatet för att kunna starta det på distans – då riskerar du att gå runt de
          här skydden. Använd tillverkarens egen styrning och tillbehör. Aggregatet, brytarna och all annan fast
          installation ska kopplas in av ett registrerat elinstallationsföretag.
        </p>
      </Callout>
      <p>
        En del aggregat har också en förinställd starttid på panelen, till exempel Harvias Cilindro. Kontrollera alltid att inget ligger på eller nära
        aggregatet innan du ställer in den.
      </p>

      <h2>Bastu eller spabad – vad drar mest?</h2>
      <p>
        Spabadet, i de flesta fall. Det håller vattnet varmt dygnet runt, och Folkpool anger 2 500–4 000 kWh per år som
        normalt. Bastun i exemplet ovan hamnar under 1 500 kWh även med tre långa pass i veckan. Har du ett spabad är det
        locket, temperaturen och filtertiderna som gör störst skillnad. Det går vi igenom i{" "}
        <Link href="/guider/spabad-elkostnad">guiden om spabadets elkostnad</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Harvia:{" "}
          <a href="https://www.harvia.com/en/ideas-and-trends/sustainability-and-safety/faq-about-the-energy-consumption-of-sauna-bathing/">
            Frågor och svar om bastubadets energiförbrukning (på engelska)
          </a>
        </li>
        <li>
          Harvia:{" "}
          <a href="https://www.harvia.com/en-US/ideas-and-trends/sustainability-and-safety/tips-for-energy-efficient-and-sustainable-use-of-an-electric-heater/">
            Tips för energisnål användning av elaggregat (på engelska)
          </a>
        </li>
        <li>
          Harvia:{" "}
          <a href="https://cdn.shopify.com/s/files/1/0840/4369/4353/files/PC70XE_PC70XW_PC90XE_PC90XW.pdf">
            Handbok för Cilindro PC70 och PC90 (pdf, svenska från sidan 6)
          </a>
        </li>
        <li>
          Helen:{" "}
          <a href="https://www.helen.fi/globalassets/asiakaspalvelu/kodit/energiankayton-neuvonta/kulutusluvut/forbrukningssiffror.pdf">
            Elapparaternas elförbrukning i siffror (pdf)
          </a>
        </li>
        <li>
          Folkpool:{" "}
          <a href="https://www.folkpool.se/spabad/artiklar/energiforbrukning-och-spabad">
            Minska energiförbrukningen på ditt spabad
          </a>
        </li>
        <li>
          Elsäkerhetsverket:{" "}
          <a href="https://www.elsakerhetsverket.se/privatpersoner/anlita-ett-elinstallationsforetag">
            Anlita ett elinstallationsföretag
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur många kWh drar en bastu per gång?",
            a: "Ungefär 7–9 kWh för två timmar med ett aggregat på 6 kW, enligt Harvia. En större eller sämre isolerad bastu drar mer, och ett kortare pass drar mindre.",
          },
          {
            q: "Hur lång tid tar det att värma upp en bastu?",
            a: "Ungefär en timme om bastun är välisolerad och aggregatet har rätt effekt. Tar det mycket längre tid kan stenarna behöva staplas om, eller så är aggregatet för litet för rummet.",
          },
          {
            q: "Kan jag starta bastun med ett smart uttag eller relä?",
            a: "Nej, gör inte det. Fjärrstart kräver en säkerhetsbrytare eller dörrbrytare som är gjord för aggregatet. Använd tillverkarens egen styrning och låt ett registrerat elinstallationsföretag koppla in den.",
          },
        ]}
      />
    </ArticlePage>
  );
}
