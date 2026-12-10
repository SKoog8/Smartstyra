import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("bergvarme-eller-luft-vatten");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Bergvärme och luft-vatten är de två vanligaste värmepumparna för hus med vattenburen värme: bergvärmepumpen
          hämtar värme ur ett borrhål i berget, luft-vattenvärmepumpen ur uteluften.
        </strong>{" "}
        Båda värmer elementen och varmvattnet, men de beter sig olika när det blir riktigt kallt. Eftersom värmen ofta är
        den största posten på elräkningen i en villa kan valet märkas i många år. Här går vi igenom skillnaderna och hur
        du räknar på dem för just ditt hus.
      </p>

      <h2>Den stora skillnaden: varifrån värmen kommer</h2>
      <p>
        Energimyndigheten beskriver skillnaden så här: berggrundens temperatur är ungefär densamma året om, och därför
        fungerar bergvärme i hela landet. Luft-vattenvärmepumpen passar både mindre och större hus i södra Sverige, men
        fungerar sämre i norra Sverige med långa och kalla vintrar. När det är riktigt kallt finns det helt enkelt för
        lite värme i uteluften.
      </p>
      <p>
        Det betyder att luft-vattenpumpen ger minst värme per kilowattimme el just de dagar då huset behöver mest. Då
        får tillsatsen, oftast en elpatron, hjälpa till. Läs mer om det i guiden om{" "}
        <Link href="/guider/elpatron-gar-hela-tiden">varför elpatronen går hela tiden</Link>.
      </p>

      <h2>Jämförelse i korthet</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Bergvärme</th>
              <th>Luft-vatten</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Värmekälla</td>
              <td>Borrhål i berget</td>
              <td>Uteluften</td>
            </tr>
            <tr>
              <td>Var i landet</td>
              <td>Hela landet</td>
              <td>Främst södra Sverige</td>
            </tr>
            <tr>
              <td>Energiklass rumsvärme</td>
              <td>Oftast A++ eller A+++</td>
              <td>Ofta A+ eller A++, ibland A+++</td>
            </tr>
            <tr>
              <td>Kräver</td>
              <td>Vattenburen värme och att det går att borra på tomten</td>
              <td>Vattenburen värme och plats för en utedel</td>
            </tr>
            <tr>
              <td>Anmälan till kommunen</td>
              <td>Ja</td>
              <td>Kolla med kommunen</td>
            </tr>
            <tr>
              <td>Att tänka på</td>
              <td>Avstånd till grannars borrhål och brunnar</td>
              <td>Ljud från utedelen och att avfrostningsvattnet kan ledas bort</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Energiklasserna kommer från Energimyndighetens genomgång av värmepumpstyper. Kan du inte borra finns markvärme,
        där slangen grävs ner i ytjorden. Den har enligt Energimyndigheten samma energiklasser som bergvärme men kräver
        gott om mark.
      </p>

      <h2>Titta på energimärkningen för kallt klimat</h2>
      <p>
        Energimärkningen av värmepumpar visar en karta över Europa med tre klimatzoner: varmare, medel och kallare.
        Energimyndigheten råder dig att framför allt titta på effekten i det kallare klimatet, eftersom den visar hur
        mycket värme pumpen ger i svenska förhållanden. Etiketten visar också ljudnivån för inne- och utedelen. Tio
        decibel mer upplevs ungefär som dubbelt så högt ljud, så jämför de siffrorna om utedelen ska stå nära ett
        sovrum eller en granne.
      </p>
      <p>
        Be installatören om pumpens årsvärmefaktor (SCOP) för kallt klimat och om hur stor del av årets värme den
        beräknas klara utan tillsats i ditt hus. Det är de siffrorna som avgör elräkningen.
      </p>

      <h2>Räkna på skillnaden</h2>
      <p>
        Med bergvärme tillkommer borrningen, så jämför offerternas totalpris. Frågan är om en lägre elförbrukning
        betalar en eventuell mellanskillnad. Ta in offerter på båda och räkna så här:
      </p>
      <Callout title="Räkneexempel – byt ut siffrorna mot dina egna" tone="mint">
        <p>
          Antag att huset behöver 20 000 kWh värme per år för element och varmvatten. Antag att bergvärmepumpen i ditt
          hus når 3,5 kWh värme per kWh el över året och luft-vattenpumpen 2,8, med varmvatten och tillsats inräknat.
          Då drar bergvärmen 20 000 / 3,5 = cirka 5 700 kWh och luft-vattenpumpen 20 000 / 2,8 = cirka 7 100 kWh. Det
          är en skillnad på ungefär 1 400 kWh per år. Med ett totalt elpris på 2 kr/kWh blir det cirka 2 800 kronor per
          år. Dela prisskillnaden mellan offerterna med den summan, så får du ungefär hur många år det tar innan
          bergvärmen har tjänat in sig.
        </p>
      </Callout>
      <p>
        Värdena i exemplet är antaganden, inte mätningar. Ju kallare vintrar, desto sämre klarar sig luft-vattenpumpen,
        så använd installatörens värden för just din ort. Hur mycket värme ditt hus behöver kan du uppskatta genom att{" "}
        <Link href="/guider/mat-din-elforbrukning">mäta din elförbrukning</Link> och jämföra vinter med sommar. Prova
        också <Link href="/kalkylator">kalkylatorn</Link>.
      </p>

      <h2>Borrhålet: anmälan och avstånd</h2>
      <p>
        En värmepump som tar värme ur berg, mark eller vatten får inte installeras utan anmälan till kommunen, enligt
        förordningen om miljöfarlig verksamhet och hälsoskydd. I vissa områden, till exempel vattenskyddsområden, kan
        kommunen ha strängare krav.
      </p>
      <p>
        SGU:s vägledning för brunnsborrning, Normbrunn-16, rekommenderar minst 20 meter mellan två energibrunnar och
        minst 30 meter till en borrad dricksvattenbrunn. Om grannarna inte har några brunnar bör energibrunnen ligga
        minst 10 meter från tomtgränsen, så att de också kan borra i framtiden. På en liten tomt i ett tätt
        villaområde kan det alltså vara svårt att få plats. Kommunen och borrföretaget kan säga vad som gäller hos dig.
      </p>

      <h2>Luft-vatten: utedelen</h2>
      <p>
        Energimyndigheten påpekar att utedelen ska placeras så att den inte stör grannar eller nattsömnen, och att
        avfrostningsvattnet måste kunna ledas bort på vintern så att det inte bildas is under pumpen eller vid
        entrén. Läs mer om varför pumpen frostar av i guiden om{" "}
        <Link href="/guider/avfrostning-varmepump">avfrostning av värmepumpen</Link>.
      </p>

      <h2>Så väljer du</h2>
      <ul>
        <li>Bor du i norra Sverige, eller har ett stort hus med många boende, talar mycket för bergvärme.</li>
        <li>Går det inte att borra, eller är tomten för liten för avstånden, är luft-vatten eller markvärme alternativen.</li>
        <li>I södra Sverige kan luft-vatten räcka bra. Räkna på skillnaden i elförbrukning mot skillnaden i pris.</li>
        <li>
          Har du golvvärme med vatten blir alla värmepumpar utom luft-luft effektivare, eftersom golvvärmen klarar sig
          med lägre temperatur.
        </li>
      </ul>
      <p>
        Byter du från en elpanna eller oljepanna finns mer om besparingen och rotavdraget i guiden om att{" "}
        <Link href="/guider/byta-elpanna-mot-varmepump">byta elpanna mot värmepump</Link>. När pumpen är på plats kan
        du sänka kostnaden ytterligare genom att{" "}
        <Link href="/guider/styr-bergvarmepumpen-efter-elpriset">styra värmepumpen efter elpriset</Link>.
      </p>
      <Callout title="Installation" tone="clay">
        <p>
          Elanslutningen ska göras av ett registrerat elinstallationsföretag. Rör och köldmedia hanteras av en
          certifierad installatör, och borrningen av en brunnsborrare.
        </p>
      </Callout>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/se-over-husets-uppvarmningssystem/valj-ratt-varmepump/">
            Välj rätt värmepump
          </a>{" "}
          och{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/foretag/inkop-av-produkter/produkter-med-energimarkning/energimarkning-av-varmepumpar/">
            Energimärkning av värmepumpar
          </a>
        </li>
        <li>
          SGU:{" "}
          <a href="https://resource.sgu.se/dokument/publikation/ovriginfo/ovriginfo08broschyr/well-standard-16.pdf">
            Normbrunn-16 (Well Standard 2016)
          </a>
          , bilaga 1
        </li>
        <li>
          Riksdagen:{" "}
          <a href="https://data.riksdagen.se/dokument/sfs-1998-899.html">
            Förordning (1998:899) om miljöfarlig verksamhet och hälsoskydd
          </a>
          , 17 §
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Är bergvärme bättre än luft-vatten?",
            a: "Bergvärme fungerar i hela landet eftersom bergets temperatur är ungefär densamma året om. Luft-vatten ger mindre värme när det är riktigt kallt, men kan räcka bra i södra Sverige. Räkna på skillnaden i elförbrukning mot skillnaden i pris.",
          },
          {
            q: "Fungerar luft-vattenvärmepump i norra Sverige?",
            a: "Den fungerar, men enligt Energimyndigheten sämre i norra Sverige med långa och kalla vintrar. Då får tillsatsen göra mer av jobbet.",
          },
          {
            q: "Hur nära grannen får jag borra för bergvärme?",
            a: "SGU rekommenderar minst 20 meter mellan två energibrunnar och minst 10 meter till tomtgränsen om grannen saknar brunn. Borrningen ska anmälas till kommunen, som kan ha egna krav.",
          },
        ]}
      />
    </ArticlePage>
  );
}
