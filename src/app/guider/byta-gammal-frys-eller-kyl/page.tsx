import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("byta-gammal-frys-eller-kyl");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Att byta en gammal frys eller kyl lönar sig för elräkningen när den gamla drar betydligt mer än en ny – och det
          tar du reda på genom att mäta.
        </strong>{" "}
        Kyl och frys går dygnet runt, året runt, och Energimyndigheten räknar dem till de produkter i hemmet som drar mest
        energi. Samtidigt har nya modeller blivit mycket snålare. Här går vi igenom hur mycket en gammal frys drar, hur du
        räknar på ett byte och vad du kan göra innan du köper nytt.
      </p>

      <h2>Hur mycket el drar en gammal frys?</h2>
      <p>Energimyndigheten anger ungefär de här nivåerna:</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Apparat</th>
              <th>Förbrukning enligt Energimyndigheten</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ny frys</td>
              <td>cirka 250 kWh per år</td>
            </tr>
            <tr>
              <td>Tio år gammal frys</td>
              <td>cirka 400–500 kWh per år</td>
            </tr>
            <tr>
              <td>Kombinerad kyl och frys</td>
              <td>ungefär 200 kWh per år</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Om kombinerade kyl- och frysskåp skriver Energimyndigheten att en liknande modell drog dubbelt så mycket för tio år
        sedan och tre gånger så mycket för 15 år sedan. Förklaringen är effektivare kompressorer och tjockare isolering. Det
        är genomsnitt – din egen frys kan dra både mer och mindre, beroende på storlek, skick och var den står.
      </p>

      <h2>Mät först, räkna sedan</h2>
      <p>
        Innan du bestämmer dig är det värt att veta vad just din frys drar. Sätt en smart kontakt med energimätning mellan
        uttaget och frysen och låt den sitta minst en vecka, gärna längre. Frysen går i perioder, så en kort mätning blir
        missvisande. Ta veckans kilowattimmar gånger 52 så får du ungefär årsförbrukningen. Mer om hur du mäter finns i
        guiden <Link href="/guider/mat-din-elforbrukning">så mäter du elförbrukningen</Link>.
      </p>
      <Products ids={["tapo-p110", "shelly-plug-s-gen3"]} />
      <p>
        Jämför sedan med energimärkningen på den modell du funderar på. Där står energianvändningen per år i kilowattimmar
        (kWh/annum). Den siffran är beräknad med +4 grader i kylen och −18 grader i frysen, så ställ in samma temperaturer
        på den gamla när du mäter för att jämförelsen ska bli rättvis.
      </p>

      <Callout title="Räkneexempel (med antaganden)">
        <p>
          Antag att din gamla frys drar 450 kWh per år när du mäter, och att en ny frys av samma storlek har 250 kWh per år
          på energimärkningen. Skillnaden blir 200 kWh per år.
        </p>
        <p>
          Med ett antaget totalpris på 2 kr/kWh inklusive elnät och skatt sparar du ungefär <strong>400 kr per år</strong>.
          Varje tusenlapp som den nya frysen kostar tar alltså ungefär två och ett halvt år att tjäna in. Dela priset på den
          nya frysen med den årliga besparingen så får du antalet år.
        </p>
        <p>
          Drar den gamla bara 300 kWh blir besparingen runt 100 kr per år, och då är det svårt att motivera ett byte enbart
          för elens skull.
        </p>
      </Callout>
      <p>
        Exemplet visar att besparingen räknat i kronor sällan är stor för en enda frys. Ett byte blir lättare att motivera
        om den gamla ändå krånglar, om den drar mycket mer än genomsnittet när du mäter, eller om du kan ersätta två
        apparater med en. Vet du inte vad elen kostar dig per kilowattimme kan du räkna ut det med{" "}
        <Link href="/kalkylator">kalkylatorn</Link>.
      </p>

      <h2>Läs energimärkningen rätt</h2>
      <ul>
        <li>
          <strong>Skalan A–G:</strong> sedan den 1 mars 2021 har nya kylar och frysar en energimärkning med klasserna A
          till G. Den gamla skalan med A+++, A++ och A+ gäller inte längre för nya kylar och frysar, och klasserna
          går inte att jämföra mellan gammal och ny märkning.
        </li>
        <li>
          <strong>Titta på kilowattimmarna:</strong> Energimyndigheten råder dig att jämföra energianvändningen per år, inte
          bara klassen. Det är den siffran som syns på elräkningen.
        </li>
        <li>
          <strong>Välj lagom storlek:</strong> volymen för kyl och frys står i liter på märkningen. Energimyndigheten råder
          dig att köpa lagom stort för hushållet.
        </li>
        <li>
          <strong>QR-koden:</strong> på märkningen finns en QR-kod som leder till produktinformationsbladet med fler uppgifter om modellen. Uppgifterna
          finns också i EU:s produktdatabas EPREL.
        </li>
      </ul>

      <h2>Innan du köper nytt: sänk förbrukningen på den du har</h2>
      <p>Energimyndigheten ger några enkla råd som gäller oavsett hur gammal frysen är:</p>
      <ul>
        <li>
          <strong>Rätt temperatur:</strong> +4 grader i kylen och −18 grader i frysen. Då får du enligt
          Energimyndigheten både bra matförvaring och låg elförbrukning. Kontrollera gärna med en termometer.
        </li>
        <li>
          <strong>Frosta av:</strong> har frysen ingen automatisk avfrostning ska du frosta av den när isen byggs på.
        </li>
        <li>
          <strong>Placering:</strong> ställ inte kyl och frys nära spishällen eller ugnen, då riskerar elförbrukningen att
          öka.
        </li>
        <li>
          <strong>Låt maten svalna</strong> innan den åker in i kylen.
        </li>
      </ul>
      <p>
        Har du en extra frys i garaget eller källaren som mest står halvtom är det värt att fundera på om du behöver den
        alls. En frys du kan stänga av sparar hela sin förbrukning, inte bara skillnaden mot en ny. Vill du se vad resten av
        huset drar, läs <Link href="/guider/vad-drar-mest-el-hemma">vad drar mest el hemma?</Link> och{" "}
        <Link href="/guider/normal-elforbrukning-villa">normal elförbrukning i villa</Link>.
      </p>

      <h2>Reparera eller byta?</h2>
      <p>
        För kylar och frysar som säljs sedan mars 2021 ställer EU:s ekodesignkrav krav på reservdelar. Dörrhandtag,
        gångjärn, hyllor och korgar ska kunna köpas av konsumenter i sju år, och dörrtätningar i tio år. Termostater,
        temperaturgivare och kretskort ska finnas för professionella reparatörer. Ett trasigt handtag eller en sliten
        dörrlist på en nyare modell är alltså ofta värt att laga i stället för att byta hela skåpet.
      </p>

      <h2>Lämna den gamla rätt</h2>
      <p>
        En uttjänt kyl eller frys är elavfall. Enligt Naturvårdsverket kan du lämna den på kommunens återvinningscentral
        eller i större butiker som samlar in elavfall, och när du köper en ny får du lämna in en motsvarande gammal produkt
        hos återförsäljaren. Fråga gärna om butiken tar med sig den gamla när de levererar den nya.
      </p>

      <h2>Om strömmen går</h2>
      <p>
        En välfylld frys håller kylan längre än en halvtom, och dörren ska vara stängd så länge det går. Hur länge
        maten klarar sig och vad du ska kasta står i Beredskapshyllans guide om{" "}
        <a href="https://www.beredskapshyllan.se/guider/frysen-vid-stromavbrott">frysen vid strömavbrott</a>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/hushall/nar-du-ska-kopa-nya-produkter/vitvaror/">
            Vitvaror – kylar och frysar
          </a>
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/hushall/spara-energi-enkla-tips/">
            Spara energi – enkla tips
          </a>
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/foretag/inkop-av-produkter/produkter-med-energimarkning/energimarkning-av-kylar-och-frysar/">
            Energimärkning av kylar och frysar
          </a>
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/saljare-och-tillverkare-av-produkter/produktgrupper-a-o/produkter/kylar-och-frysar2/">
            Kylar och frysar – ekodesign och energimärkning
          </a>
        </li>
        <li>
          Naturvårdsverket:{" "}
          <a href="https://www.naturvardsverket.se/amnesomraden/avfall/avfallslag/elavfall/">Elavfall</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur mycket el drar en gammal frys?",
            a: "Enligt Energimyndigheten drar en tio år gammal frys cirka 400–500 kWh per år, mot cirka 250 kWh för en ny. Mät din egen med en smart kontakt i minst en vecka för att veta säkert.",
          },
          {
            q: "Lönar det sig att byta en fungerande frys?",
            a: "Bara om den drar betydligt mer än en ny. Med 200 kWh lägre förbrukning och 2 kr/kWh sparar du runt 400 kr per år, så det tar flera år att tjäna in en ny frys.",
          },
          {
            q: "Vilken temperatur ska kyl och frys ha?",
            a: "Energimyndigheten rekommenderar +4 grader i kylen och −18 grader i frysen. Det ger bra matförvaring och låg elförbrukning.",
          },
        ]}
      />
    </ArticlePage>
  );
}
