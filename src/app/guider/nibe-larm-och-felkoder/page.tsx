import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("nibe-larm-och-felkoder");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>Ett NIBE-larm är värmepumpens besked om en driftstörning som den inte kan åtgärda själv</strong>.
        Statuslampan lyser rött och displayen visar vad som är fel, ofta med en larmkod. Larmet spelar roll för
        elräkningen också: många larm stoppar kompressorn, och då kan det vara elpatronen som värmer huset tills felet
        är löst.
      </p>

      <h2>Gör så här när NIBE-pumpen larmar</h2>
      <ol>
        <li>
          <strong>Läs larmet i displayen.</strong> Skriv upp koden och texten, eller ta en bild. På F-serien står
          orsaken och tipsen under ”info / åtgärd”.
        </li>
        <li>
          <strong>Åtgärda det du kan själv.</strong> Öppna termostater, kontrollera luftfiltret på en
          frånluftsvärmepump och titta på husets säkringar och jordfelsbrytare.
        </li>
        <li>
          <strong>Återställ larmet.</strong> Välj ”Återställ larm och försök igen” på S-serien eller ”återställ larm”
          på F-serien. NIBE skriver att det räcker i många fall. Larmet är borta när lampan lyser vitt (S-serien) eller
          grönt (F-serien) igen.
        </li>
        <li>
          <strong>Kommer larmet tillbaka?</strong> Kontakta installatören. Ha larmkoden och pumpens serienummer (14
          siffror) till hands.
        </li>
      </ol>

      <h2>Vad betyder hjälpdrift?</h2>
      <p>
        Hjälpdrift är ett reservläge där pumpen försöker göra värme och varmvatten trots felet. Kompressorn kan vara
        avstängd, och då är det eltillsatsen som gör jobbet. Det håller huset varmt, men löser inte problemet. Därför
        fortsätter lampan att lysa rött.
      </p>
      <Callout title="Räkneexempel: ett dygn i hjälpdrift" tone="butter">
        <p>
          Anta att huset behöver 60 kWh värme per dygn, att pumpen normalt ger 3 kWh värme per kWh el och att elen
          kostar 2 kr/kWh med allt inräknat. Med kompressorn går det åt 20 kWh, alltså 40 kr. Om bara elpatronen värmer
          går det åt 60 kWh, alltså 120 kr. Skillnaden är 80 kr per dygn. Byt ut siffrorna mot dina egna.
        </p>
      </Callout>
      <p>
        Hjälpdrift är alltså bra i väntan på hjälp, men inget att låta stå. Går elpatronen utan att pumpen larmar? Läs{" "}
        <Link href="/guider/elpatron-gar-hela-tiden">varför elpatronen går hela tiden</Link>.
      </p>

      <h2>Vanliga larmkoder på NIBE</h2>
      <p>
        S-serien och F-serien har olika nummer för samma fel. Samma siffra kan dessutom betyda olika saker: 181 är
        kalibrering av en luftflödesgivare på S-serien men problem med periodisk höjning på F-serien. Tabellen är ett
        urval ur NIBE:s egen larmkodslista.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Larm</th>
              <th>S-serien</th>
              <th>F-serien</th>
              <th>Vad NIBE säger att du ska göra</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Givarfel, utegivare BT1</td>
              <td>101</td>
              <td>1</td>
              <td>Kontrollera givarens anslutning och återställ. Återkommer det: hjälpdrift och installatör</td>
            </tr>
            <tr>
              <td>Givarfel, framledning BT2</td>
              <td>102</td>
              <td>2</td>
              <td>Hjälpdrift och installatör</td>
            </tr>
            <tr>
              <td>Fel fasföljd eller saknad fas</td>
              <td>163</td>
              <td>45</td>
              <td>Stäng av pumpen, kontrollera grupp- och huvudsäkringar och starta igen</td>
            </tr>
            <tr>
              <td>Högtryckslarm</td>
              <td>164</td>
              <td>50</td>
              <td>Pumpen blir inte av med värmen. Se nedan</td>
            </tr>
            <tr>
              <td>Lågtryckslarm</td>
              <td>165</td>
              <td>51</td>
              <td>Pumpen får inte in tillräckligt med energi. Se nedan</td>
            </tr>
            <tr>
              <td>Temperaturbegränsarlarm</td>
              <td>167</td>
              <td>52</td>
              <td>För varmt vid elpatronen. Hjälpdrift och installatör</td>
            </tr>
            <tr>
              <td>Hetgaslarm</td>
              <td>170</td>
              <td>55</td>
              <td>Kompressorn är blockerad. Hjälpdrift och installatör</td>
            </tr>
            <tr>
              <td>Kommunikationsfel mot invertern</td>
              <td>205</td>
              <td>100</td>
              <td>Kan bero på till exempel åska. Återställ först. Återkommer det: hjälpdrift och installatör</td>
            </tr>
            <tr>
              <td>Problem med elanoden</td>
              <td>217</td>
              <td>166</td>
              <td>Kontakta installatören</td>
            </tr>
            <tr>
              <td>Filterlarm</td>
              <td>222</td>
              <td>184</td>
              <td>Rengör eller byt filtret enligt handboken för din modell</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Hittar du inte din kod? Sök i <a href="https://www.nibe.eu/sv-se/support/larmkoder">NIBE:s larmkodslista</a> och
        välj rätt serie först.
      </p>

      <h2>Högtryckslarm: börja med termostaterna</h2>
      <p>
        Högtryckslarm betyder att pumpen inte kan lämna ifrån sig värmen den gör. På en bergvärmepump anger NIBE stängda
        termostater, dåligt flöde, luft i värmesystemet eller ett igensatt smutsfilter som möjliga orsaker.
      </p>
      <p>
        Öppna termostaterna, lufta systemet och återställ larmet. Kommer det tillbaka är smutsfiltret nästa steg. På en
        frånluftsvärmepump i F-serien pekar NIBE i stället på luft i själva pumpens panndel. Vill du ha svalare
        inomhus är det bättre att{" "}
        <Link href="/guider/stall-in-varmekurvan-nibe">justera värmekurvan</Link> än att strypa termostaterna.
      </p>

      <h2>Lågtryckslarm: olika orsak på bergvärme och frånluft</h2>
      <ul>
        <li>
          <strong>Bergvärme:</strong> för lite energi kommer från slangen i marken. Det kan bero på luft, läckage, dåligt
          flöde, ett igensatt smutsfilter eller en ispropp för att frysskyddet är för svagt eller dåligt blandat.
        </li>
        <li>
          <strong>Frånluft (F-serien):</strong> kontrollera och rengör luftfiltret och frånluftsdonen först. Andra
          orsaker är långt stillestånd eller för lite köldmedium.
        </li>
      </ul>
      <p>
        Frånluftspumpar kan också larma för låg frånluftstemperatur. På F-serien (kod 64) stoppas kompressorn när
        frånluften går under 16 °C och all värme kommer från tillsatsen. Larmet släpper när luften har stabiliserats över
        17 °C. Sänk därför inte värmen för mycket när du reser bort. Mer om filter och fläkt finns i{" "}
        <Link href="/guider/nibe-s735-f750-installningar">guiden till NIBE S735 och F750</Link>.
      </p>

      <h2>När du ska ringa installatören direkt</h2>
      <p>
        Vid givarfel på framledningen, hetgaslarm och temperaturbegränsarlarm är NIBE:s råd att välja hjälpdrift och
        kontakta installatören. Detsamma gäller alla larm som kommer tillbaka. Återställ inte om och om igen, för då
        döljer du felet i stället för att lösa det.
      </p>
      <Callout title="Öppna inte det som är inkapslat" tone="clay">
        <p>
          Filter, termostater och säkringar kan du kontrollera själv. Arbete med pumpens fasta elanslutning ska göras av
          ett registrerat elinstallationsföretag, och köldmediekretsen lämnar du till servicefirman.
        </p>
      </Callout>

      <h2>Källor</h2>
      <ul>
        <li>
          NIBE: <a href="https://www.nibe.eu/sv-se/support/larmkoder">Larmkoder för S-serien och F-serien</a> (läst 26
          december 2026)
        </li>
        <li>
          NIBE:{" "}
          <a href="https://assetstore.nibe.se/hcms/v2.3/entity/document/872310/storage/ODcyMzEwLzAvbWFzdGVy">
            Användarhandbok S1156/S1256 (UHB SV 2246-1)
          </a>{" "}
          – statuslampa, återställning och hjälpdrift
        </li>
        <li>
          NIBE:{" "}
          <a href="https://assetstore.nibe.se/hcms/v2.3/entity/document/330613/storage/MzMwNjEzLzAvbWFzdGVy">
            Installatörshandbok F750 (IHB SV 2218-3)
          </a>{" "}
          – larmhantering och felsökning på F-serien
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur återställer jag larmet på en NIBE-värmepump?",
            a: "Välj ”Återställ larm och försök igen” i displayen på S-serien eller ”återställ larm” på F-serien. Lyser lampan vitt respektive grönt efteråt är larmet borta. Fortsätter den lysa rött finns felet kvar.",
          },
          {
            q: "Kan jag ha pumpen i hjälpdrift tills installatören kommer?",
            a: "Ja, det är vad läget är till för. Räkna med högre elförbrukning, eftersom kompressorn kan vara avstängd och eltillsatsen då gör värmen.",
          },
          {
            q: "Varför får min NIBE högtryckslarm?",
            a: "Pumpen kan inte lämna ifrån sig värmen. Vanliga orsaker enligt NIBE är stängda termostater, lågt flöde, luft i värmesystemet eller ett igensatt smutsfilter.",
          },
        ]}
      />
    </ArticlePage>
  );
}
