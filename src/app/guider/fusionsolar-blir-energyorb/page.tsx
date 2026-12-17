import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("fusionsolar-blir-energyorb");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          EnergyOrb Europe är den plattform och app som ska ersätta FusionSolar, Huaweis system för att övervaka och styra
          solceller, växelriktare och hembatterier, för användare i Europa.
        </strong>{" "}
        Har du Huawei-solceller har du troligen fått ett meddelande i FusionSolar-appen om bytet. Det skapade mycket oro i
        somras, och sedan dess har datumen flyttats. Här är vad som faktiskt är bekräftat i dag, 17 december 2026, och vad
        du behöver göra. Kortfattat: ingenting just nu, men det finns ett par saker du inte ska göra.
      </p>

      <h2>Vad är det som händer?</h2>
      <p>
        I början av juli 2026 skickade Huawei ett meddelande i FusionSolar-appen till användare i Europa. Enligt det har
        Huawei Digital Power bestämt att lämna över driften av FusionSolar i Europa till Energy Orb B.V., ett holländskt
        bolag. Huawei beskriver det som en del av en strategi för att lokalisera verksamheten i Europa. Energy Orb skriver på
        sin egen webbplats att servrarna ska stå i EU och att driften och supporten ska skötas från Europa, under europeiska
        regler.
      </p>
      <p>Enligt Huaweis meddelande ändras följande adresser:</p>
      <ul>
        <li>Appen heter EnergyOrb Europe och ska finnas för iPhone och Android.</li>
        <li>Webbportalen flyttar till monitor.energyorb.com.</li>
        <li>Programmeringsgränssnittet (API) för andra system flyttar till openapi.monitor.energyorb.com.</li>
      </ul>
      <p>
        Det är bara övervakningen som byter ägare. Växelriktaren, batteriet och optimerarna sitter kvar som de gör och
        fortsätter att producera, ladda och ladda ur. Appen visar vad anläggningen gör, men styr inte om panelerna producerar
        el.
      </p>

      <h2>Tidsplanen har skjutits upp</h2>
      <p>Den ursprungliga planen i Huaweis meddelande såg ut så här:</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Ursprungligt datum</th>
              <th>Vad som skulle hända</th>
              <th>Läget 17 december</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>15 juli 2026</td>
              <td>EnergyOrb Europe öppnar</td>
              <td>Har inte hänt</td>
            </tr>
            <tr>
              <td>15 juli – 15 november</td>
              <td>FusionSolar och EnergyOrb körs parallellt</td>
              <td>Bara FusionSolar fungerar</td>
            </tr>
            <tr>
              <td>16 november 2026</td>
              <td>Det går inte längre att logga in i FusionSolar</td>
              <td>FusionSolar fungerar som vanligt</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Bytet sköts upp redan i juli. Enligt installatörer som följer frågan meddelade Huawei då att flytten inte skulle ske
        före 15 augusti, och att det nya datumet skulle meddelas minst två veckor i förväg. Något sådant besked har inte
        kommit. När vi kontrollerade i dag visar monitor.energyorb.com bara att plattformen kommer snart, och appen EnergyOrb
        Europe finns inte i svenska App Store. Energy Orb skriver själva att plattformen fortfarande utvecklas och att
        tidsplanen publiceras när den är bekräftad. FusionSolar-appen fick däremot en ny version så sent som 15 december.
      </p>
      <p>
        En italiensk installatör uppger att Huawei i Italien har sagt till installatörerna att bytet nu väntas under början
        av 2027. Det är inget officiellt datum, så räkna inte med det förrän Huawei eller Energy Orb själva går ut med det.
      </p>

      <h2>Vad du ska göra nu</h2>
      <Callout title="Fem saker att tänka på medan du väntar">
        <ol>
          <li>
            <strong>Fortsätt använda FusionSolar.</strong> Enligt Huawei ska du kunna logga in i EnergyOrb Europe med samma
            användarnamn och lösenord. Se till att du vet vilka de är.
          </li>
          <li>
            <strong>Radera inte kontot, anläggningen eller enheterna.</strong> I Huaweis meddelande är det just så du säger
            nej till flytten. Gör du ingenting flyttas konto, inställningar och historik automatiskt.
          </li>
          <li>
            <strong>Spara en kopia av din historik.</strong> Exportera årsrapporten för 2026 från webbportalen. Den är bra att
            ha om något går fel i flytten, och för att jämföra produktionen med elräkningen.
          </li>
          <li>
            <strong>Ladda inte ner fel app.</strong> I App Store finns en app som heter Orb Energy, från ett annat bolag, som
            inte har med Huawei att göra. Vänta på en länk från Huawei, Energy Orb eller din installatör.
          </li>
          <li>
            <strong>Lämna aldrig ut lösenordet.</strong> Flytten sker automatiskt och kostar ingenting. Hör någon av sig och
            vill ha ditt lösenord eller betalt för att flytta anläggningen, är det ett bedrägeriförsök.
          </li>
        </ol>
      </Callout>

      <h2>Styrning och integrationer kan påverkas</h2>
      <p>
        Det är här bytet kan märkas mest för dig som styr hemmet smart. Allt som hämtar data från Huaweis moln går via
        FusionSolar i dag, och den adressen ska bytas. Det gäller till exempel molnbaserade integrationer i{" "}
        <Link href="/guider/home-assistant-for-elstyrning">Home Assistant</Link> och Homey, och tjänster som läser av eller
        styr batteriet via molnet. Utvecklare av flera sådana integrationer har varnat för att de kan sluta fungera tills de
        har anpassats till EnergyOrb.
      </p>
      <p>
        Integrationer som pratar med växelriktaren direkt i hemnätverket, via Modbus, går inte via molnet och påverkas inte.
        Har du ett molnbaserat flöde som är viktigt, till exempel att{" "}
        <Link href="/guider/smart-styrning-hembatteri">batteriet laddas efter elpriset</Link> eller att det{" "}
        <Link href="/guider/sank-effektavgiften-tibber-hembatteri">kapar effekttopparna</Link>, skriv ner dina inställningar
        nu. Kontrollera dem igen när flytten är gjord.
      </p>
      <p>
        Enligt installatörer som återger Huaweis besked ska anläggningens inställningar och historik följa med till den nya
        plattformen. Ska något ändras i anläggningen, till exempel ett batteri eller en effektmätare som
        läggs till, ska det göras av ett registrerat elinstallationsföretag.
      </p>

      <h2>Påverkas garantin?</h2>
      <p>
        Nej, enligt Huawei. Meddelandet säger att flytten inte påverkar anläggningens drift, hur data lagras eller
        garantivillkoren för enheterna. Funderar du på att skaffa solceller och undrar hur Huawei står sig mot andra märken,
        läs <Link href="/guider/solceller-och-batteri-jamforelse">jämförelsen av solceller och batterier</Link>.
      </p>
      <p>
        Vi uppdaterar guiden när Huawei eller Energy Orb meddelar ett nytt datum, eller när appen finns att ladda ner.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Energy Orb:{" "}
          <a href="https://www.energyorb.com/">Om plattformen och vanliga frågor</a> och{" "}
          <a href="https://monitor.energyorb.com/">monitor.energyorb.com</a> (läst 17 december 2026)
        </li>
        <li>
          Huawei Digital Power: meddelandet om flytten i FusionSolar-appen, 1 juli 2026, återgivet i sin helhet på{" "}
          <a href="https://www.photovoltaikforum.com/thread/262248-huawei-umstellung-auf-neue-app-und-externen-betreiber-vorerst-gestoppt/">
            Photovoltaikforum
          </a>
        </li>
        <li>
          Apple App Store:{" "}
          <a href="https://apps.apple.com/se/app/fusionsolar/id1529080383">FusionSolar</a> (versionshistorik, läst 17
          december 2026)
        </li>
        <li>
          Solar Assistance (belgisk installatör):{" "}
          <a href="https://solar-assistance.be/en/nieuws/fusionsolar-becomes-energyorb-europe-what-does-this-mean-for-you/">
            FusionSolar becomes EnergyOrb Europe
          </a>
          , uppdaterad 2 november 2026
        </li>
        <li>
          Carosello (italiensk installatör):{" "}
          <a href="https://www.carosello.net/blog/efficienza-energetica-5/energyorb-europe-slitta-al-2027-fusionsolar-resta-cosa-fare-201">
            EnergyOrb Europe slitta al 2027?
          </a>
          , 7 december 2026
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Slutar FusionSolar-appen att fungera?",
            a: "Så småningom, men inte än. Den ursprungliga planen var att stänga inloggningen 16 november 2026. Bytet sköts upp, och i dag, 17 december, fungerar FusionSolar som vanligt. Huawei har sagt att det nya datumet ska meddelas minst två veckor i förväg.",
          },
          {
            q: "Måste jag skapa ett nytt konto i EnergyOrb Europe?",
            a: "Nej, enligt Huawei. Du ska kunna logga in med samma användarnamn och lösenord som i FusionSolar, och din historik och dina inställningar flyttas med automatiskt.",
          },
          {
            q: "Producerar solcellerna el om appen inte fungerar?",
            a: "Ja. Appen visar bara vad anläggningen gör. Växelriktaren och batteriet arbetar vidare även om appen eller molnet ligger nere. Det du kan förlora är överblicken och larmen.",
          },
        ]}
      />
    </ArticlePage>
  );
}
