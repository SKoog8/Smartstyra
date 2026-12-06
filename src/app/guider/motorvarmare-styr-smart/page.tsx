import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("motorvarmare-styr-smart");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          En motorvärmare är ett elektriskt värmeelement i bilens motor som värmer kylvätskan eller motorblocket innan
          du startar
        </strong>
        , så att motorn slits mindre och drar mindre bränsle de första kilometrarna. Den är bra att ha, men den är
        också en förbrukare som lätt står på i onödan. Kopplar du in bilen när du kommer hem och låter den stå till
        morgonen betalar du för många timmars el som inte gör motorn varmare. Med ett kopplingsur eller en smart
        styrning betalar du bara för den tid som behövs.
      </p>

      <h2>Hur mycket el drar en motorvärmare?</h2>
      <p>
        Det beror på modellen och motorns storlek. DEFA, en av de stora tillverkarna, anger att deras motorvärmare
        vanligtvis drar mellan 400 och 1 200 watt. Har bilen även en kupévärmare kommer den till: enligt DEFA drar en
        kupévärmare 800 till 2 100 watt. Effekten står ofta på värmaren eller i bruksanvisningen. Vill du veta exakt
        kan du mäta, se <Link href="/guider/mat-din-elforbrukning">så mäter du elförbrukningen</Link>.
      </p>

      <h2>Hur länge ska motorvärmaren vara på?</h2>
      <p>
        Kortare än många tror. Energimyndigheten skriver att det oftast räcker att motorvärmaren startar en timme
        innan motorn ska startas. DEFA säger att det kan ta 30 minuter till 2 timmar beroende på motor, värmare och
        utetemperatur, och att du bör räkna med minst en timme när det är minusgrader. Elsäkerhetsverket anger 1,5–3
        timmar som normal uppvärmningstid.
      </p>
      <p>
        Det viktiga är vad som händer efter det. Enligt DEFA når motorn termisk balans efter ungefär tre timmar. Efter
        det håller elen bara temperaturen uppe, och resten går ut i luften. Motorn tar ingen skada av att stå inkopplad
        längre, men elen är bortkastad.
      </p>
      <p>En tumregel som stämmer med källorna:</p>
      <ul>
        <li>Runt noll grader: ungefär en timme.</li>
        <li>Kallare än så: längre, men sällan mer än tre timmar.</li>
        <li>
          Plusgrader: DEFA skriver att motorvärmaren gör nytta redan vid +10 °C och anger minst en halvtimme även
          när det är varmt.
        </li>
      </ul>

      <h2>Så mycket kostar det att låta den stå på hela natten</h2>
      <Callout title="Räkneexempel" tone="butter">
        <p>
          Antag en motorvärmare på 600 W och ett totalpris på 2 kronor per kWh inklusive elnät, skatt och moms. Byt ut
          siffrorna mot dina egna.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Inkopplad</th>
                <th>El per morgon</th>
                <th>Kostnad per morgon</th>
                <th>20 arbetsdagar</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Hela natten, 10 timmar</td>
                <td>6 kWh</td>
                <td>12 kr</td>
                <td>240 kr</td>
              </tr>
              <tr>
                <td>Kopplingsur, 1,5 timmar</td>
                <td>0,9 kWh</td>
                <td>1,80 kr</td>
                <td>36 kr</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Skillnaden blir drygt 200 kronor i månaden med de här antagandena. Har du dessutom en kupévärmare på 1 500 W
          som står på hela natten blir skillnaden mycket större.
        </p>
      </Callout>
      <p>
        Räkna på din egen förbrukning i <Link href="/kalkylator">kalkylatorn</Link>.
      </p>

      <h2>Fyra sätt att styra motorvärmaren</h2>
      <h3>1. Kopplingsur för utomhusbruk</h3>
      <p>
        Det enklaste och billigaste. Ställ in att uttaget slås på en till två timmar före den tid du brukar åka.
        Kopplingsuret ska enligt bruksanvisningen vara avsett för utomhusbruk. Elsäkerhetsverket kräver också att
        bilvärmarens anslutningssladd är märkt med minst IP44 när den används utomhus.
      </p>
      <h3>2. Bilvärmarens egen styrenhet</h3>
      <p>
        Många bilvärmesystem har en egen styrenhet i bilen, med fjärrkontroll eller app. Du ställer in när du ska åka
        och enheten räknar själv ut när värmen ska starta. DEFA beskriver till exempel ett automatiskt läge i sin
        styrpanel Futura som inte startar alls om det är varmare än +10 °C. Det är praktiskt om du inte åker samma tid
        varje dag.
      </p>
      <h3>3. Smart relä i elcentralen</h3>
      <p>
        Om motorvärmaruttaget har en egen grupp i elcentralen kan ett smart relä slå av och på gruppen. Då kan du styra
        det från en app eller från <Link href="/guider/home-assistant-for-elstyrning">Home Assistant</Link>, till exempel
        med en automation som räknar baklänges från avfärdstiden och tar hänsyn till utetemperaturen. Reläet sitter i
        elcentralen och ska installeras av ett registrerat elinstallationsföretag. Läs mer i guiden om att{" "}
        <Link href="/guider/shelly-elpris-utan-home-assistant">styra apparater med Shelly</Link>.
      </p>
      <Products ids={["shelly-pro-1", "shelly-pro-1pm"]} />

      <h3>4. Smart uttag – bara om det tål utomhusmiljö</h3>
      <p>
        Ett vanligt smart uttag för inomhusbruk hör inte hemma vid motorvärmaruttaget. Elsäkerhetsverket säger dessutom
        att du aldrig ska ansluta en bilvärmare till ett uttag inomhus. Välj i så fall en produkt som tillverkaren anger
        är avsedd för utomhusbruk.
      </p>

      <h2>Lönar det sig att styra efter elpriset?</h2>
      <p>
        Mindre än för många andra förbrukare. Motorvärmaren måste gå precis innan du åker, så den kan inte flyttas till
        nattens billigaste timmar som en <Link href="/guider/styr-varmvattenberedaren-med-shelly">varmvattenberedare</Link>{" "}
        eller elbilsladdning. Den stora besparingen kommer av att korta tiden, inte av att välja timme.
      </p>
      <p>
        Undvik också att låta en automation slå av och på motorvärmaren många gånger per timme för att jaga billiga
        kvartar. DEFA skriver att livslängden minskar drastiskt i uttag där strömmen kopplas till och från flera gånger
        i timmen, och att garantin då inte gäller. Ett sammanhängande pass före avfärd är det som fungerar.
      </p>
      <p>
        Har ditt nätbolag effektavgift kan det däremot vara värt att tänka på morgontoppen. Startar motorvärmare,
        kupévärmare, varmvattenberedare och spis samtidigt blir effekttoppen högre. Läs mer om{" "}
        <Link href="/guider/effektavgift">effektavgiften</Link>.
      </p>

      <h2>Säkerheten först</h2>
      <ul>
        <li>
          Elsäkerhetsverket rekommenderar att bilvärmaren ansluts via en jordfelsbrytare och att du testar den minst två
          gånger per år.
        </li>
        <li>Lämna aldrig kvar sladden i uttaget när bilen inte är inkopplad, och kläm den inte i en dörr eller ett fönster.</li>
        <li>Kontrollera sladd, kontakt och uttag regelbundet och byt det som är skadat.</li>
        <li>Själva motorvärmaren ska monteras av en fackman.</li>
        <li>
          Ett nytt uttag, en ny grupp eller ett relä i elcentralen ska alltid installeras av ett registrerat
          elinstallationsföretag.
        </li>
        <li>
          Ladda inte elbilen i motorvärmaruttaget. Elsäkerhetsverket avråder från regelbunden laddning i
          vanliga vägg- och motorvärmaruttag, se <Link href="/guider/valj-laddbox">välj laddbox</Link>.
        </li>
      </ul>

      <h2>Källor</h2>
      <ul>
        <li>
          Elsäkerhetsverket:{" "}
          <a href="https://elsakerhetsverket.se/privatpersoner/dina-elprodukter/produkter-a-o/bilvarmare">Bilvärmare</a>
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/flerbostadshus/dialog-med-boende/">
            Dialog med boende
          </a>
        </li>
        <li>
          DEFA: <a href="https://www.defa.com/se/fragor-om-motorvarmare/">Frågor om motorvärmare</a>,{" "}
          <a href="https://www.defa.com/se/support/elektrisk-bilvarme/">Elektrisk bilvärme – vanliga frågor</a> och{" "}
          <a href="https://www.defa.com/se/produkt/safestart-300-serien/">SafeStart 300-serien</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur länge ska motorvärmaren vara på vid minusgrader?",
            a: "Räkna med minst en timme. Ju kallare det är, desto längre, men efter ungefär tre timmar blir motorn inte varmare enligt DEFA. Längre tid än så är bortkastad el.",
          },
          {
            q: "Är det farligt att ha motorvärmaren på hela natten?",
            a: "Motorn tar ingen skada, men det kostar el i onödan. Använd ett kopplingsur eller bilvärmarens egen styrenhet så att värmen bara går före avfärd.",
          },
          {
            q: "Kan jag använda ett smart uttag till motorvärmaren?",
            a: "Bara om uttaget är gjort för utomhusbruk. En säkrare lösning är ett smart relä i elcentralen som styr motorvärmaruttagets grupp, installerat av ett registrerat elinstallationsföretag.",
          },
        ]}
      />
    </ArticlePage>
  );
}
