import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("stall-in-varmekurvan-daikin-altherma");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Värmekurvan, som Daikin kallar väderberoende kurva, är den inställning som bestämmer hur varmt vatten
          Altherma-värmepumpen skickar ut i element eller golvvärme vid olika utetemperaturer.
        </strong>{" "}
        Ligger kurvan högre än huset behöver blir det för varmt inne, och det kostar el varje dag hela vintern.
        Daikin skriver i sin bruksanvisning att varje grad lägre rumstemperatur kan spara upp till 6 procent av
        uppvärmningskostnaden. Menyerna nedan kommer från Daikins svenska handböcker för Altherma 3 R F och Altherma 3
        H HT. Altherma 4 har en annan skärm och beskrivs i ett eget avsnitt längre ner.
      </p>

      <h2>Slå på väderberoende drift</h2>
      <p>
        Kurvan används bara när pumpen styr efter utetemperaturen. Gå till <strong>[2.4] Klimat 1 ›
        Temperaturkontroll</strong> och välj <strong>Väderberoende</strong>. I läget Fast skickar pumpen ut samma
        temperatur oavsett väder, och då sparar du inget på att justera kurvan. Själva kurvan ställer du in under{" "}
        <strong>[2.5] Klimat 1 › Kurva för väderberoende uppvärmning</strong>. Har du en andra zon, till exempel
        golvvärme och element på olika kretsar, finns samma inställningar under [3.4] och [3.5] för Klimat 2.
      </p>

      <h2>Två sorters kurva: 2-punkt eller lutning och offset</h2>
      <p>
        Altherma 3 kan visa kurvan på två sätt. Du byter under <strong>[2.E] Klimat 1 › Kurvtyp väderberoende
        drift</strong>, och valet gäller alla zoner och varmvattnet.
      </p>
      <ul>
        <li>
          <strong>2-punktskurva</strong>: du anger två punkter, en framledningstemperatur vid en låg utetemperatur och
          en vid en hög. Pumpen drar en rak linje mellan dem. Kallare än den låga punkten och varmare än den höga
          planar kurvan ut.
        </li>
        <li>
          <strong>Lutningskalibrerad kurva</strong>: du ändrar lutning och offset. Lutningen höjer eller sänker mest
          när det är kallt ute, offset flyttar hela kurvan lika mycket. I bruksanvisningen för Altherma 3 H HT anges den
          här typen som standard.
        </li>
      </ul>
      <p>Det är samma kurva, bara två sätt att ställa in den. Välj det du tycker är lättast att förstå.</p>

      <h2>Fabriksvärden på Altherma 3 R F</h2>
      <p>
        Enligt installatörshandboken är 2-punktskurvan förinställd till 35 °C framledning när det är −10 °C ute och
        25 °C när det är 15 °C ute. Mellan punkterna räknar pumpen fram temperaturen längs en rak linje:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Ute</th>
              <th>Framledning med fabriksvärdena</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>−10 °C eller kallare</td>
              <td>35 °C</td>
            </tr>
            <tr>
              <td>−5 °C</td>
              <td>33 °C</td>
            </tr>
            <tr>
              <td>0 °C</td>
              <td>31 °C</td>
            </tr>
            <tr>
              <td>5 °C</td>
              <td>29 °C</td>
            </tr>
            <tr>
              <td>15 °C eller varmare</td>
              <td>25 °C</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Linjen sjunker alltså 10 grader över 25 graders skillnad ute, 0,4 grader framledning per grad ute. Din
        installatör har troligen ändrat värdena vid driftsättningen, särskilt om du har element som behöver varmare
        vatten än golvvärme. Skriv upp vad som står innan du ändrar något, så att du kan gå tillbaka.
      </p>

      <h2>Justera steg för steg</h2>
      <p>
        Daikins tabell utgår från hur det känns inne vid vanliga och vid kalla utetemperaturer. Med lutning och offset:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Vid vanliga utetemperaturer</th>
              <th>Vid kalla utetemperaturer</th>
              <th>Gör så här</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Lagom</td>
              <td>För varmt</td>
              <td>Sänk lutningen</td>
            </tr>
            <tr>
              <td>Lagom</td>
              <td>För kallt</td>
              <td>Höj lutningen</td>
            </tr>
            <tr>
              <td>För varmt</td>
              <td>För varmt</td>
              <td>Sänk offset</td>
            </tr>
            <tr>
              <td>För varmt</td>
              <td>Lagom</td>
              <td>Sänk offset och höj lutningen</td>
            </tr>
            <tr>
              <td>För kallt</td>
              <td>För kallt</td>
              <td>Höj offset</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Med 2-punktskurvan gör du motsvarande med punkterna: är det för varmt bara när det är kallt ute sänker du
        temperaturen i den kalla punkten, är det för varmt jämt sänker du båda. Ändra en sak i taget, ett par grader,
        och ge huset minst ett dygn innan du bedömer resultatet. Golvvärme reagerar långsammare än element.
      </p>
      <Callout title="Räkneexempel: vad är en grad värd?">
        <p>
          Antag att värmepumpen använder 8 000 kWh el om året till uppvärmning och att elen kostar 2 kr/kWh allt
          inräknat. Båda siffrorna är antaganden. Med Energimyndighetens tumregel om ungefär 5 procent per grad ger en
          grad lägre inomhus runt 400 kWh mindre per år, cirka 800 kr. Räkna på ditt eget hus i{" "}
          <Link href="/kalkylator">kalkylatorn</Link>.
        </p>
      </Callout>

      <h2>Gränser du inte ska ändra på måfå</h2>
      <p>
        Kurvan begränsas av en lägsta och högsta framledningstemperatur under [2.8]. På Altherma 3 R F är fabriksvärdena
        25 °C och 55 °C. Har du golvvärme ska maxtemperaturen följa golvtillverkarens anvisning. Har du två zoner ska
        enligt Daikin zonen med lägst temperatur, oftast golvvärmen, vara huvudzon, annars kan för varmt vatten nå
        golvet. De här inställningarna är installatörens, så ändra dem tillsammans med den som installerade pumpen.
      </p>
      <p>
        I väderberoende läge kan du också tillfälligt växla temperaturen upp eller ner, som mest 10 grader. Det är
        bra för en kall vecka men inte en ersättning för en rätt inställd kurva.
      </p>

      <h2>Daikin Altherma 4</h2>
      <p>
        Altherma 4 H F har bara 2-punktskurva. Välj Väderberoende under <strong>[1.5] Börvärde uppvärmning</strong> och
        ställ in kurvan under <strong>[1.8] Klimat 1 › Kurva för väderberoende uppvärmning</strong>. Du flyttar
        punkterna genom att dra dem på skärmen eller med knapparna − och +. Daikin påpekar att element kan arbeta med
        större temperaturskillnad mellan fram- och returledning än golvvärme, så vid samma framledning blir
        elementens medeltemperatur lägre. Därför kan element behöva en högre kurva.
      </p>

      <h2>Undvik stora svängningar</h2>
      <p>
        Daikin avråder från att skruva upp önskad rumstemperatur för att det ska bli varmt fortare, det går inte
        snabbare. Med golvvärme rekommenderar de att undvika stora svängningar, eftersom det tar tid och energi att
        värma upp igen. Läs mer i guiden om <Link href="/guider/nattsankning-lonar-det-sig">nattsänkning</Link>.
      </p>
      <p>
        Vill du flytta värmen till billiga timmar har Altherma 4 ingångar för SG Ready-signaler under [9.14]
        Behovsstyrning, som kan styras av en extern styrning. Inkopplingen ska göras av ett registrerat
        elinstallationsföretag. Läs mer om att{" "}
        <Link href="/guider/styr-bergvarmepumpen-efter-elpriset">styra värmepumpen efter elpriset</Link>. Har du en
        annan pump? Se guiderna för <Link href="/guider/stall-in-varmekurvan-nibe">NIBE</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-thermia">Thermia</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-ivt">IVT</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-ctc">CTC</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-vaillant">Vaillant</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-samsung-ehs">Samsung EHS</Link> och{" "}
        <Link href="/guider/stall-in-varmekurvan-mitsubishi-ecodan">Mitsubishi Ecodan</Link>. För Daikins luft-luft-värmepumpar finns guiden om{" "}
        <Link href="/guider/installningar-luftvarmepump-mitsubishi-panasonic-daikin">inställningar på
        luftvärmepumpen</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Daikin:{" "}
          <a href="https://www.daikin.se/content/dam/document-library/user%20reference%20guide/heat/Air%20to%20water%20heat%20pump%20low%20temperature/EHVZ-D6V9W_4PSV618960-1_User%20reference%20guide_Swedish.pdf">
            Användarhandbok Daikin Altherma 3 R F
          </a>{" "}
          (väderberoende kurva, kurvtyper och finjustering)
        </li>
        <li>
          Daikin:{" "}
          <a href="https://www.daikin.eu/content/dam/document-library/Installer-reference-guide/heat/air-to-water-heat-pump-low-temperature/EHVZ-D6V9W,ERGA04-08DVA_4PSV618957-1_Installer%20reference%20guide_Swedish.pdf">
            Installatörens referenshandbok Daikin Altherma 3 R F
          </a>{" "}
          (fabriksvärden och temperaturgränser)
        </li>
        <li>
          Daikin:{" "}
          <a href="https://www.daikin.se/content/dam/document-library/operation-manuals/heat/air-to-water-heat-pump-high-temperature/ETBH-D6V9W,ETBX-D6V9W,ETVH-D6V9WG,ETVX-D6V9WG_4PSV586455-1C_Operation%20manual_Swedish.pdf">
            Bruksanvisning Daikin Altherma 3 H HT F+W
          </a>{" "}
          (standardkurvtyp och tips för energibesparing)
        </li>
        <li>
          Daikin:{" "}
          <a href="https://www.daikin.se/content/dam/document-library/Installer-reference-guide/heat/air-to-water-heat-pump-high-temperature/epsk06-10av3/EPSK06-10AV3.EPSK(08-10.12-14)AW1.EPSKS-AV3.EPVX07(U)A.EPVX(10.14)A(4V.9W).EPVX(10.14)SUA4V_Installer%20reference%20guide.Software%20update%20MMI%20v4.0.0%20=%20P7_4PSV773391-1D_Swedish.pdf">
            Installatörens referenshandbok Daikin Altherma 4 H F
          </a>{" "}
          (2026, värmekurva och Smart Grid)
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/energieffektivisering/">Energieffektivisering</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Var ställer jag in värmekurvan på Daikin Altherma 3?",
            a: "Under [2.5] Klimat 1 › Kurva för väderberoende uppvärmning. Kurvan används bara om [2.4] Temperaturkontroll står på Väderberoende.",
          },
          {
            q: "Vad är fabriksinställningen på kurvan?",
            a: "På Altherma 3 R F är den 35 °C framledning vid −10 °C ute och 25 °C vid 15 °C ute. Installatören kan ha ändrat den, så kolla vad som står i din pump.",
          },
          {
            q: "Ska jag ändra lutning eller offset?",
            a: "Lutningen om det bara är fel när det är kallt ute, offset om det är lika fel vid alla utetemperaturer. Ändra ett par grader och vänta minst ett dygn.",
          },
        ]}
      />
    </ArticlePage>
  );
}
