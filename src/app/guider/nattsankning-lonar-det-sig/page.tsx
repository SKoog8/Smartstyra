import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("nattsankning-lonar-det-sig");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>Nattsänkning betyder att du sänker inomhustemperaturen några grader under natten och höjer den igen på
        morgonen.</strong> Det låter som en självklar besparing – och med direktverkande el är det ofta det. Med
        värmepump är svaret mer ”det beror på”, och fel gjort kan det till och med bli dyrare. Här är hur du tänker.
      </p>

      <h2>Varför nattsänkning kan spara</h2>
      <p>
        Ett hus tappar värme i takt med skillnaden mellan inne- och utetemperatur. Är det svalare inne under några timmar
        läcker det ut mindre värme under de timmarna. Enligt Energimyndigheten minskar energin för uppvärmning med
        ungefär fem procent för varje grad du sänker inomhus. Den siffran gäller en varaktig sänkning – vid nattsänkning
        sparar du bara under de timmar det faktiskt är svalare, och du får betala för att värma upp igen.
      </p>

      <h2>Direktverkande el: oftast lönsamt</h2>
      <p>
        Med elelement eller elgolvvärme kostar varje kilowattimme värme lika mycket oavsett när den produceras – en
        kilowattimme el blir en kilowattimme värme. Då är det enkelt: lägre temperatur under natten ger mindre
        värmeförlust, och uppvärmningen på morgonen kostar inte mer per kilowattimme än annars.{" "}
        <Link href="/guider/smarta-elementtermostater">Smarta elementtermostater</Link> eller{" "}
        <Link href="/guider/adax-wifi-element">uppkopplade element</Link> sköter det automatiskt.
      </p>

      <h2>Värmepump: små sänkningar, annars risk för elpatronen</h2>
      <p>
        En värmepump ger flera kilowattimmar värme för varje kilowattimme el. Men den är byggd för att leverera värme
        jämnt och långsamt. Om huset har svalnat flera grader på morgonen och pumpen ska värma upp snabbt kan den behöva
        ta hjälp av elpatronen, som bara ger en kilowattimme värme per kilowattimme el. Då kan uppvärmningen på morgonen
        äta upp det du sparade under natten.
      </p>
      <p>
        Tillverkarna stödjer funktionen men varnar för tillsatsen. CTC beskriver nattsänkning som ett sätt att spara
        energi, och i CTC:s exempel sänks temperaturen 2 °C. IVT skriver i sin handbok att inställningar som får det
        elektriska tillskottet att gå ger högre förbrukning, och råder dig att välja så låg temperatur som möjligt.
      </p>
      <ul>
        <li>
          <strong>Sänk lite.</strong> En till två grader är en rimlig början med värmepump.
        </li>
        <li>
          <strong>Kontrollera tillsatsen.</strong> Titta i pumpens driftstatistik dagen efter. Har elpatronen gått på
          morgonen – minska sänkningen eller stäng av den.
        </li>
        <li>
          <strong>Tröga system tål sämre.</strong> Golvvärme i betong reagerar på timmar, inte minuter. Där ger
          nattsänkning lite, eftersom golvet knappt hinner svalna innan det är dags att värma igen.
        </li>
      </ul>

      <h2>Nattsänkning eller prisstyrning?</h2>
      <p>
        Med kvartspris är frågan egentligen inte natt eller dag, utan dyrt eller billigt. Ofta är natten billigast och
        morgonen och kvällen dyrast. Då är det bättre att låta huset vara varmt på natten och sänka några grader under
        de dyra timmarna – motsatsen till klassisk nattsänkning. Många värmepumpar kan göra det automatiskt, till exempel
        NIBE:s Smart Price Adaption, Thermias Smart Price och IVT:s SmartGrid.{" "}
        <Link href="/guider/styr-bergvarmepumpen-efter-elpriset">Så styr du värmepumpen efter elpriset</Link>.
      </p>
      <Callout title="Räkneexempel: direktverkande el" tone="butter">
        <p>
          Antag att huset använder 12 000 kWh el per år till uppvärmning och att du sänker 2 grader i 8 timmar varje natt.
          Om fem procent per grad gällde dygnet runt skulle 2 grader spara 10 procent. Under en tredjedel av dygnet blir
          det i grova drag 10 % / 3 ≈ 3 procent, eller cirka 400 kWh per år – minus det huset behöver för att värmas upp
          igen. Siffrorna är antaganden. Med 2 kr/kWh blir det några hundralappar per år.
        </p>
      </Callout>

      <Products ids={["tado-x-radiator", "netatmo-valves", "adax-neo-wifi"]} />

      <h2>Sov svalare – det räcker ofta</h2>
      <p>
        Det enklaste är ofta att ha sovrummet svalare hela tiden och resten av huset som vanligt. Stäng sovrumsdörren
        och sänk termostaten där. Då slipper du uppvärmningstoppen på morgonen helt.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/hushall/spara-energi-enkla-tips/">
            Spara energi – enkla tips
          </a>
        </li>
        <li>
          CTC:{" "}
          <a href="https://www.rskdatabasen.se/infodocs/MAN/MAN_31_6212574.pdf">
            Installations- och skötselanvisning CTC EcoLogic L/M
          </a>{" "}
          (nattsänkning och semesterläge)
        </li>
        <li>
          IVT:{" "}
          <a href="https://vvs.teamwahlin.se/wp-content/uploads/2022/10/Agarmanual-IVT-Geo-600-C.pdf">
            Användarhandledning Geo 600C
          </a>{" "}
          (eltillskott och temperaturinställningar)
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Lönar sig nattsänkning med bergvärme?",
            a: "Bara om sänkningen är liten, en till två grader, och elpatronen inte behöver gå på morgonen. Kontrollera pumpens statistik för tillsatsen efter några dygn.",
          },
          {
            q: "Lönar sig nattsänkning med direktverkande el?",
            a: "Ja, oftast. En kilowattimme el blir en kilowattimme värme oavsett tid, så lägre temperatur på natten minskar värmeförlusten utan att uppvärmningen blir dyrare per kWh.",
          },
          {
            q: "Ska jag sänka på natten om jag har kvartspris?",
            a: "Inte nödvändigtvis. Natten är ofta billigast. Sänk hellre under de dyraste timmarna, som ofta är morgon och kväll.",
          },
        ]}
      />
    </ArticlePage>
  );
}
