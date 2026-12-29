import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("stall-in-varmekurvan-ctc");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Värmekurvan är den inställning som bestämmer hur varmt vatten CTC-värmepumpen skickar ut i element eller
          golvvärme vid olika utetemperaturer.
        </strong>{" "}
        En för hög kurva ger ett varmare hus än du behöver och en högre elräkning. Enligt Energimyndigheten minskar
        energin för uppvärmning med ungefär fem procent för varje grad du sänker inomhus. Menyerna nedan kommer från
        CTC:s handbok till styrningen CTC EcoLogic, som används med CTC:s luft-vatten- och bergvärmepumpar. Andra
        CTC-modeller har liknande inställningar men kan ha andra menynamn.
      </p>

      <h2>Kurvlutning och kurvjustering</h2>
      <ul>
        <li>
          <strong>Kurvlutning</strong> är framledningstemperaturen när det är −15 °C ute. Lutning 50 betyder alltså
          50 °C ut till elementen vid −15 °C. En högre lutning ger mer värme ju kallare det blir.
        </li>
        <li>
          <strong>Kurvjustering</strong> flyttar hela kurvan uppåt eller nedåt lika mycket vid alla utetemperaturer.
        </li>
      </ul>
      <p>
        Du hittar inställningarna under <strong>Avancerat › Inställningar › Värmesystem › Värmesystem 1 ›
        Värmekurva</strong>. Där kan du också finjustera kurvan direkt i grafen. Har du fler värmesystem, till exempel
        golvvärme på en egen shunt, har varje system en egen kurva.
      </p>

      <h2>Bra startvärden enligt CTC</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Värmesystem</th>
              <th>Kurvlutning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Endast golvvärme</td>
              <td>35</td>
            </tr>
            <tr>
              <td>Lågtemperatursystem (välisolerade hus)</td>
              <td>40</td>
            </tr>
            <tr>
              <td>Normaltemperatursystem (fabriksinställning)</td>
              <td>50</td>
            </tr>
            <tr>
              <td>Högtemperatursystem (äldre hus, små radiatorer, dålig isolering)</td>
              <td>60</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Står din pump på 50 och du har golvvärme eller ett välisolerat hus kan det alltså finnas en del att sänka.
      </p>

      <h2>Ställ in kurvan steg för steg</h2>
      <p>CTC:s metod bygger på om det är plus- eller minusgrader ute:</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Under 0 °C ute</th>
              <th>Över 0 °C ute</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>För kallt inne</td>
              <td>Öka kurvlutningen ett par grader</td>
              <td>Öka kurvjusteringen ett par grader</td>
            </tr>
            <tr>
              <td>För varmt inne</td>
              <td>Minska kurvlutningen ett par grader</td>
              <td>Minska kurvjusteringen ett par grader</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        <strong>Vänta ett dygn</strong> efter varje ändring innan du ändrar igen. CTC skriver att injusteringen kan ta
        några veckor.
      </p>
      <p>Under tiden du ställer in kurvan rekommenderar CTC att</p>
      <ul>
        <li>nattsänkningen är avstängd</li>
        <li>alla termostatventiler på elementen står fullt öppna, så att du hittar den lägsta kurvan som räcker</li>
        <li>du kör utan rumsgivare den första tiden, så att pumpen bara går efter utetemperaturen och kurvan.</li>
      </ul>
      <Callout title="Räkneexempel: vad är en grad värd?">
        <p>
          Antag att värmepumpen använder 8 000 kWh el om året till uppvärmning och att elen kostar 2 kr/kWh allt
          inräknat. Båda siffrorna är antaganden. En grad lägre ger ungefär 5 % = 400 kWh mindre per år, runt 800 kr.
          Räkna på ditt eget hus i <Link href="/kalkylator">kalkylatorn</Link>.
        </p>
      </Callout>

      <h2>Max- och minframledning</h2>
      <p>
        Kurvan begränsas av en högsta och en lägsta framledningstemperatur. Med golvvärme ska den högsta aldrig ligga
        över det golvtillverkaren rekommenderar. Ändra gränserna tillsammans med din installatör om du är osäker.
      </p>

      <h2>Elprisstyrning i CTC EcoLogic</h2>
      <p>
        Med myUplink aktiverat kan styrningen hämta elpriset för ditt elområde (SE1–SE4). Under{" "}
        <strong>Avancerat › Inställningar › Kommunikation › Elpriser</strong> slår du på Prisstyrning och väljer
        region. Styrningen delar in priset i Högt, Medium och Lågt, antingen automatiskt eller efter gränser du sätter
        själv. Högt pris aktiverar SmartGrid Blockering och lågt pris SmartGrid Lågpris.
      </p>
      <p>
        Ställ in kurvan först. Prisstyrning flyttar värmen till billiga timmar, men den rättar inte till en kurva som
        ger för mycket värme. Läs mer om att{" "}
        <Link href="/guider/styr-bergvarmepumpen-efter-elpriset">styra bergvärmepumpen efter elpriset</Link>. Har du
        en annan pump? Se guiderna för <Link href="/guider/stall-in-varmekurvan-nibe">NIBE</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-thermia">Thermia</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-ivt">IVT</Link> och{" "}
        <Link href="/guider/stall-in-varmekurvan-mitsubishi-ecodan">Mitsubishi Ecodan</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          CTC:{" "}
          <a href="https://www.rskdatabasen.se/infodocs/MAN/MAN_31_6212574.pdf">
            Installations- och skötselanvisning CTC EcoLogic L/M
          </a>{" "}
          (2023, värmekurva, grundvärden och elpriser)
        </li>
        <li>
          CTC: <a href="https://ctc.se/ctc-myuplink">myUplink</a>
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
            q: "Vad betyder lutning 50 på CTC?",
            a: "Att framledningstemperaturen är 50 °C när det är −15 °C ute. 50 är fabriksinställningen och passar enligt CTC ett normaltemperatursystem med radiatorer.",
          },
          {
            q: "Vilken kurvlutning ska jag ha med golvvärme?",
            a: "CTC föreslår lutning 35 som startvärde när huset bara har golvvärme. Justera sedan efter hur det känns, och överskrid aldrig golvtillverkarens högsta temperatur.",
          },
          {
            q: "Ska jag ändra lutning eller justering?",
            a: "Lutningen när det är fel vid minusgrader, justeringen när det är fel vid plusgrader. Ändra ett par grader och vänta ett dygn.",
          },
        ]}
      />
    </ArticlePage>
  );
}
