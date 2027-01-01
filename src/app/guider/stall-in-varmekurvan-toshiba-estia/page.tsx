import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("stall-in-varmekurvan-toshiba-estia");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Autokurvan är Toshibas namn på värmekurvan i Estia: inställningen som bestämmer hur varmt vatten värmepumpen
          skickar ut i element eller golvvärme vid olika utetemperaturer.
        </strong>{" "}
        Ju lägre vattentemperatur huset klarar sig med, desto effektivare arbetar pumpen. En kurva som ligger för högt
        kostar därför el hela vintern.
      </p>
      <p>
        Guiden bygger på Toshibas manualer för luft/vatten-värmepumpen Estia med köldmediet R32 (modellnamn som börjar på
        HWT) och den äldre serien med R410A (HWS-455, HWS-805 och HWS-1405). Har du en annan modell kan koder och
        fabriksvärden skilja sig. Använd då manualen som hör till din pump.
      </p>

      <h2>Kolla först att Auto läge är på</h2>
      <p>
        Det är i <strong>Auto läge</strong> som vattentemperaturen följer vädret. Då visar displayen bokstaven{" "}
        <strong>A</strong> i stället för en temperatur. Ser du en siffra vid värmen är det en fast temperatur som gäller,
        och då spelar kurvan ingen roll.
      </p>
      <ol>
        <li>Tryck på menyknappen och markera Auto läge (Auto mode på engelska).</li>
        <li>Tryck på F2 för att öppna inställningen.</li>
        <li>Välj PÅ med uppåtpilen och bekräfta med menyknappen.</li>
      </ol>

      <h2>Flytta hela kurvan med kod 27</h2>
      <p>
        Är huset lite för varmt eller lite för kallt i alla väder räcker det att flytta hela kurvan, upp till 5 grader åt
        varje håll. Det här står i bruksanvisningen för R32-modellerna och kräver ingen installatörsmeny:
      </p>
      <ol>
        <li>Öppna menyn så att Auto läge är markerat.</li>
        <li>Håll F1 intryckt i minst 4 sekunder. Kod 27 visas.</li>
        <li>Tryck på F2 för att komma till Data och ändra värdet med pilarna, från −5 till +5. Fabriksvärdet är 0.</li>
        <li>Spara med menyknappen.</li>
      </ol>
      <p>
        Har du två fjärrkontroller går det bara på huvudfjärrkontrollen. Ta ett steg i taget. Siffran gäller vattnet, så
        −1 betyder inte en grad svalare inne.
      </p>

      <h2>Fem punkter bestämmer värmekurvan</h2>
      <p>
        Hos till exempel LG och Samsung bygger kurvan på två punkter. Estia har fem, så värmen kan ändras runt en viss
        utetemperatur utan att hela kurvan flyttas. Så här ser zon 1 ut från fabrik:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Punkt</th>
              <th>Utetemperatur</th>
              <th>Vattentemperatur</th>
              <th>Kod för vattnet</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>A</td>
              <td>−20 °C</td>
              <td>40 °C</td>
              <td>2C</td>
            </tr>
            <tr>
              <td>B</td>
              <td>−10 °C</td>
              <td>35 °C</td>
              <td>2D</td>
            </tr>
            <tr>
              <td>C</td>
              <td>0 °C</td>
              <td>30 °C</td>
              <td>2E</td>
            </tr>
            <tr>
              <td>D</td>
              <td>10 °C</td>
              <td>25 °C</td>
              <td>2F</td>
            </tr>
            <tr>
              <td>E</td>
              <td>20 °C</td>
              <td>20 °C</td>
              <td>30</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Siffrorna är fabriksvärden, inte rekommendationer för ditt hus. Golvvärme klarar sig med svalare vatten än
        element, så i ett hus med element kan installatören ha höjt kurvan. Vattnet måste alltid bli svalare för varje
        punkt från A till E. Har huset golvvärme får det aldrig bli varmare än golvtillverkaren tillåter.
      </p>
      <p>
        Finns det en zon 2, till exempel golvvärme på bottenvåningen och element på övervåningen, följer den från fabrik
        zon 1 med 80 procent. Den kan också få egna temperaturer, men aldrig högre än zon 1.
      </p>

      <Callout title="Räkneexempel: hela kurvan eller bara en punkt?">
        <p>
          Anta att installatören har ställt in 45 °C vid −10 °C ute, 38 °C vid 0 °C och 32 °C vid 10 °C. När det är 5 °C
          ute ligger vattnet mitt emellan de två sista: (38 + 32) / 2 = 35 °C.
        </p>
        <p>
          Sätter du kod 27 på −2 blir det 33 °C, men då sjunker även temperaturen vid −10 °C, till 43 °C. Sänker du i
          stället bara punkt D från 32 till 28 °C blir det också (38 + 28) / 2 = 33 °C vid 5 °C ute, medan det fortfarande
          är 45 °C vid −10 °C.
        </p>
      </Callout>

      <h2>Ändra punkterna: installatörens meny</h2>
      <p>
        Koderna för punkterna ligger i <strong>FIELD SETTING MENU</strong>, under Hydro Unit DN. På R410A-serien heter det
        FC for Hydro unit. Menyn beskrivs i installationsanvisningen, inte i bruksanvisningen. Be därför installatören
        ändra, eller stäm av med installatören innan du gör det själv, särskilt om pumpen har garanti kvar. I samma meny
        finns inställningar som inte har med kurvan att göra. Fotografera alltid värdena först.
      </p>

      <h2>Justera steg för steg</h2>
      <ol>
        <li>
          <strong>Öppna termostaterna</strong> i de rum du använder mest, så att de inte stryper värmen medan du testar.
        </li>
        <li>
          <strong>Lika fel i alla väder?</strong> Ändra kod 27 ett steg.
        </li>
        <li>
          <strong>Fel bara när det är riktigt kallt?</strong> Då är det punkt A och B som ska ändras.
        </li>
        <li>
          <strong>För varmt höst och vår men lagom på vintern?</strong> Be installatören sänka punkt D, och kanske C.
        </li>
        <li>
          <strong>Vänta ett par dygn</strong> innan du ändrar igen. Golvvärme i betong reagerar extra långsamt.
        </li>
        <li>
          <strong>Sänk tills det blir för svalt</strong> och gå sedan tillbaka ett steg.
        </li>
      </ol>

      <h2>Två inställningar till som påverkar elen</h2>
      <ul>
        <li>
          <strong>Elpatronen, kod B8.</strong> På R32-modellerna finns en spärr som stänger av elpatronen för
          husvärmen när det är varmare ute än en vald gräns, från 20 ner till −5 °C. Från fabrik är den avstängd. Fråga
          installatören om den passar ditt hus. Läs mer om{" "}
          <Link href="/guider/elpatron-gar-hela-tiden">varför elpatronen går hela tiden</Link>.
        </li>
        <li>
          <strong>Natt sänkning.</strong> Funktionen sänker den inställda temperaturen med 5 grader mellan klockan 22 och
          6 om du inte ändrar tiderna. Det sparar inte alltid el med en värmepump. Läs om{" "}
          <Link href="/guider/nattsankning-lonar-det-sig">nattsänkning lönar sig</Link> innan du slår på den.
        </li>
      </ul>
      <p>
        Vill du se vad en lägre förbrukning betyder i kronor kan du räkna på det i{" "}
        <Link href="/kalkylator">kalkylatorn</Link>.
      </p>
      <p>
        Har du en annan pump? Se guiderna för <Link href="/guider/stall-in-varmekurvan-nibe">NIBE</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-lg-therma-v">LG Therma V</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-samsung-ehs">Samsung EHS</Link> och{" "}
        <Link href="/guider/stall-in-varmekurvan-panasonic-aquarea">Panasonic Aquarea</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Toshiba:{" "}
          <a href="https://sundbybergs-kyl-varmecenter.xn--toshiba-vrmepumpar-ttb.se/media/xbxdvcwj/anvandarmanual-estia-vagghangd-hydrobox.pdf">
            Bruksanvisning Estia, väggmonterad hydroenhet
          </a>{" "}
          (svenska, R32, sidorna 12–13)
        </li>
        <li>
          Toshiba:{" "}
          <a href="https://xn--toshiba-vrmepumpar-ttb.se/media/zd3pbxxd/anvandarmanual-estia-aio.pdf">
            Instruktionsbok Estia, allt i ett
          </a>{" "}
          (svenska, R32, sidorna 6–7)
        </li>
        <li>
          Toshiba:{" "}
          <a href="https://www.toshiba-aircon.co.uk/content/dam/public-toshiba/gb/documents/products/air-to-water-heat-pump/r32-estia-split-system/20230217_IM_2F30151001_05_R32_Hydro-_1XWH_M3_T6-9W_60-110-140_EN.pdf/_jcr_content/renditions/original./20230217_IM_2F30151001_05_R32_Hydro-_1XWH_M3_T6-9W_60-110-140_EN.pdf">
            Installation manual, Hydro Unit R32
          </a>{" "}
          (engelska, sidorna 57–62)
        </li>
        <li>
          Toshiba:{" "}
          <a href="https://petroterm.com/download/product/public/toshiba-estia-r32-termopompa/file_62286a2354bc0.pdf">
            Installationsanvisning, hydroenhet R410A
          </a>{" "}
          (svenskt avsnitt, sidorna 233–236, via återförsäljaren Petroterm)
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/se-over-husets-uppvarmningssystem/valj-ratt-varmepump/">
            Välj rätt värmepump
          </a>{" "}
          (om varför lägre vattentemperatur gör pumpen effektivare)
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Vad betyder A på displayen på Toshiba Estia?",
            a: "Att Auto läge är på. Värmepumpen räknar då själv ut vattentemperaturen efter hur kallt det är ute, enligt autokurvan. Visas en siffra i stället är det en fast temperatur som gäller.",
          },
          {
            q: "Vilken värmekurva har Toshiba Estia från fabrik?",
            a: "I zon 1 är det 40 °C vatten vid −20 °C ute, 35 °C vid −10 °C, 30 °C vid 0 °C, 25 °C vid 10 °C och 20 °C vid 20 °C. Installatören kan ha ändrat värdena.",
          },
          {
            q: "Kan jag ändra värmekurvan själv?",
            a: "Du kan flytta hela kurvan upp till 5 grader upp eller ner med kod 27, som beskrivs i bruksanvisningen. De fem punkterna ligger i installatörens meny, så stäm av med installatören innan de ändras.",
          },
        ]}
      />
    </ArticlePage>
  );
}
