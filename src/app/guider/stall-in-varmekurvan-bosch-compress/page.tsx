import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("stall-in-varmekurvan-bosch-compress");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

const BOSCH = "https://www.bosch-homecomfort.se";
const HANDBOK = `${BOSCH}/globalassets/content-images/dokumentbibliotek/handbocker`;

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Värmekurvan är den inställning som bestämmer hur varmt vatten Bosch-värmepumpen skickar ut i element eller
          golvvärme vid olika utetemperaturer.
        </strong>{" "}
        Ligger den för högt betalar du för värme du inte behöver. Enligt Bosch sparar du under vinterhalvåret ungefär
        fem procent av elen till uppvärmningen för varje grad du sänker inomhus.
      </p>
      <p>
        Bosch har använt flera olika styrningar i Compress-serien, och kurvan ställs in på olika sätt i dem. Börja
        därför med att ta reda på vilken du har.
      </p>

      <h2>Var hittar du värmekurvan på din Compress?</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Modell</th>
              <th>Här finns inställningen</th>
              <th>Det här ändrar du</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Compress 7800i LW (bergvärme)</td>
              <td>Meny › Värmekrets 1 › Mer… › Värmekurva VK1</td>
              <td>Baspunkt, ändpunkt och ibland komfortpunkt</td>
            </tr>
            <tr>
              <td>Compress 3800i EW (frånluft)</td>
              <td>Meny › Värme › Värmekrets 1 › Avancerat VK1 › Värmekurva VK1</td>
              <td>Baspunkt, ändpunkt och en enskild punkt</td>
            </tr>
            <tr>
              <td>Compress 6000 LW/LWM (bergvärme)</td>
              <td>1 Rumstemperatur › 1.1 Krets 1 Värme › 1.1.5 Värmekurva</td>
              <td>Vänster punkt, höger punkt och var femte grad däremellan</td>
            </tr>
            <tr>
              <td>Compress 7000i AW (luft-vatten)</td>
              <td>Vrid på menyratten i utgångsläget</td>
              <td>Önskad rumstemperatur, som i sin tur ändrar kurvan</td>
            </tr>
            <tr>
              <td>Compress 3000 EW, version 2.0 (frånluft)</td>
              <td>Vänsterknappen › Vald värmekurva › Ändra</td>
              <td>En siffra mellan 0 och 10, från fabrik 4,0</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Menyerna kan skilja sig mellan programvaruversioner. Stämmer det inte hos dig: leta upp handboken för din
        modell på Boschs sida.
      </p>

      <h2>Baspunkt, ändpunkt och komfortpunkt</h2>
      <ul>
        <li>
          <strong>Ändpunkten</strong> är framledningstemperaturen vid den lägsta utetemperaturen. Den bestämmer hur
          brant kurvan är. På äldre modeller heter den höger punkt.
        </li>
        <li>
          <strong>Baspunkten</strong> är kurvans andra ände och påverkar mest när det är milt ute. På äldre modeller
          heter den vänster punkt.
        </li>
        <li>
          <strong>Komfortpunkten</strong> böjer kurvan vid en viss utetemperatur. På 7800i syns den bara om
          installatören har valt den kurvtypen.
        </li>
      </ul>
      <p>
        Så här ser Boschs fabriksinställda radiatorkurva ut på Compress 6000: 22 °C på framledningen när det är 20 °C
        ute, 35,7 °C vid 0 °C och 60 °C vid −35 °C. Det är en utgångspunkt, inte ett facit för ditt hus.
      </p>

      <h2>Ställ in kurvan steg för steg</h2>
      <ol>
        <li>
          <strong>Skriv upp värdena du har i dag</strong>, eller ta en bild av displayen. Då kan du alltid gå tillbaka.
        </li>
        <li>
          <strong>Öppna termostaterna på elementen.</strong> Bosch skriver att de alltid bör stå fullt öppna och att
          värmen ska regleras med kurvan. Vill du ha det lite svalare i sovrummet går det bra att strypa just där.
        </li>
        <li>
          <strong>Fel temperatur när det är riktigt kallt ute?</strong> Ändra ändpunkten: uppåt om du fryser, nedåt om
          det är för varmt.
        </li>
        <li>
          <strong>Kyligt runt noll, men bra annars?</strong> Höj kurvan just där, med komfortpunkten eller värdet vid
          0 °C.
        </li>
        <li>
          <strong>Lika fel i alla väder?</strong> Flytta båda ändarna lika mycket. Då behåller kurvan sin lutning.
        </li>
        <li>
          <strong>Vänta innan du ändrar igen.</strong> Bosch anger ett till två dygn för 7800i och minst ett dygn för
          6000 och 3000. Huset behöver tid att ställa om sig.
        </li>
      </ol>
      <p>
        Gör bara små ändringar åt gången. På Compress 3000 EW är Boschs råd högst 0,5 enheter per gång.
      </p>
      <Callout title="Räkneexempel: vad är en grad värd?">
        <p>
          Antag att värmepumpen använder 7 000 kWh el om året till uppvärmning och att elen kostar 2 kr/kWh allt
          inräknat. Båda siffrorna är antaganden. En grad lägre inomhus ger då ungefär 5 % = 350 kWh mindre per år,
          alltså runt 700 kr. Räkna på ditt eget hus i <Link href="/kalkylator">kalkylatorn</Link>.
        </p>
      </Callout>

      <h2>För hög kurva kan väcka elpatronen</h2>
      <p>
        På Compress 3000 EW är högsta framledning 54 °C från fabrik. Bosch varnar för att höja den gränsen samtidigt
        som kurvan är för hög: över 60 °C värmer bara elpatronen, och elförbrukningen ökar kraftigt.
      </p>
      <p>
        Stora och täta temperaturändringar kan också dra igång elpatronen, eftersom pumpen då hamnar långt från sitt
        mål. Bosch råder dig att sänka högst tre grader, räknat från 20 °C inne, och avråder från att blockera
        elpatronen. Läs mer om varför{" "}
        <Link href="/guider/elpatron-gar-hela-tiden">elpatronen går hela tiden</Link>.
      </p>

      <h2>Golvvärme</h2>
      <p>
        Golvvärme behöver en lägre kurva än element. Ställ aldrig in en högre framledning än golvtillverkaren
        rekommenderar. Har du både golvvärme och element på skilda värmekretsar har varje krets sin egen kurva.
      </p>

      <h2>Elprisstyrning med SmartGrid</h2>
      <p>
        I appen Bosch HomeCom Easy finns SmartGrid, som sänker temperaturen när elen är dyr och höjer den när elen är
        billig. Bosch anger att den får flytta temperaturen upp till två grader med wifi-modulen K30 och en grad med den
        äldre modulen Icom. Du behöver en uppkopplad pump och ett elavtal där priset följer timmarna. Bosch
        rekommenderar den inte för frånluftsvärmepumpar.
      </p>
      <p>
        Ställ in kurvan först. Prisstyrningen flyttar värmen till billigare timmar, men rättar inte till en kurva som
        ger för mycket värme. Läs mer om att{" "}
        <Link href="/guider/styr-bergvarmepumpen-efter-elpriset">styra bergvärmepumpen efter elpriset</Link>. Har du en
        annan pump? Se guiderna för <Link href="/guider/stall-in-varmekurvan-nibe">NIBE</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-ivt">IVT</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-thermia">Thermia</Link> och{" "}
        <Link href="/guider/stall-in-varmekurvan-vaillant">Vaillant</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Bosch:{" "}
          <a href="https://backend.omnishare.net/gfx/Files/116/SE%20-%20Dokumentarkiv/Installations-%20och%20anvandarhandledningar/Bergvarmepumpar/Bosch/Bosch%20Compress%207800i%20LWM/anvandarmanual_Compress7800iLW-F.pdf">
            Användarhandledning Compress 7800i LW
          </a>{" "}
          (2022)
        </li>
        <li>
          Bosch: <a href={`${HANDBOK}/franluft/3800-ew/anv_cs3800ew.pdf`}>Användarhandledning Compress 3800i EW</a>{" "}
          (2019)
        </li>
        <li>
          Bosch:{" "}
          <a href={`${HANDBOK}/vatskavatten/anvandarhandledning_compress3500_5000_6000_lwm.pdf`}>
            Användarhandledning Compress 3500/5000/6000
          </a>{" "}
          (2013)
        </li>
        <li>
          Bosch:{" "}
          <a href={`${BOSCH}/globalassets/content-images/compress-7000i-aw/anvandarhandledning_compress_7000iaw_6720820559_02.pdf`}>
            Bruksanvisning Compress 7000i AW
          </a>{" "}
          (2016)
        </li>
        <li>
          Bosch:{" "}
          <a href={`${HANDBOK}/franluft/anvandarhandledning_compress-3000_2.0_ew_9.pdf`}>
            Användarhandledning Compress 3000 2.0 EW/9
          </a>{" "}
          (2012)
        </li>
        <li>
          Bosch: <a href={`${BOSCH}/support/oversikt/`}>Vanliga frågor</a>,{" "}
          <a href={`${BOSCH}/support/ordlista/`}>ordlista</a> och{" "}
          <a href={`${BOSCH}/support/energitips/`}>energitips</a>
        </li>
        <li>
          Bosch: <a href={`${BOSCH}/smartgrid/`}>SmartGrid</a> och{" "}
          <a href={`${BOSCH}/support/uppkoppling/homecomeasy/`}>frågor om HomeCom Easy</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur sänker jag värmekurvan på en Bosch Compress?",
            a: "På 7800i går du till Värmekrets 1, Mer… och Värmekurva VK1 och sänker ändpunkten lite. På Compress 6000 sänker du höger punkt under 1.1.5 Värmekurva. Vänta minst ett dygn innan du ändrar igen.",
          },
          {
            q: "Ska termostaterna på elementen vara öppna?",
            a: "Ja, Bosch skriver att de alltid bör stå fullt öppna och att värmen ska regleras med värmekurvan. Du kan strypa i ett enskilt rum, till exempel sovrummet.",
          },
          {
            q: "Varför hittar jag ingen värmekurva på min Compress 7000i AW?",
            a: "Bruksanvisningen för användare beskriver ingen sådan meny. Du ställer i stället in önskad rumstemperatur, och då ändras värmekurvan. Räcker det inte får du be installatören justera kurvan.",
          },
        ]}
      />
    </ArticlePage>
  );
}
