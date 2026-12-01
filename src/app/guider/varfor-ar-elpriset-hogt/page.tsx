import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("varfor-ar-elpriset-hogt");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Elpriset är högt i vinter för att flera saker slår till samtidigt: lite vatten i vattenkraftens magasin, färre
          kärnkraftsreaktorer i drift under hösten, höga gaspriser i Europa och begränsad överföring från norr till söder.
        </strong>{" "}
        I november låg snittpriset på elbörsen runt 1,85 kronor per kWh i elområde 3 och 2,64 kronor i elområde 4,
        enligt regeringen. Det är så högt att det statliga högkostnadsskyddet har slagit till. Här är orsakerna, förklarade
        utan jargong – och vad du själv kan göra.
      </p>

      <h2>1. Lite vatten i magasinen</h2>
      <p>
        Vattenkraften är normalt den billigaste och mest flexibla elen i Norden. Efter en torr period är nivåerna i de
        nordiska vattenmagasinen låga, skriver både Energimarknadsinspektionen och Energimyndigheten. Mindre vatten betyder
        att vattenkraftsägarna sparar på det som finns och tar mer betalt för det, eftersom vattnet ska räcka hela
        vintern.
      </p>

      <h2>2. Kärnkraften har producerat mindre</h2>
      <p>
        Under hösten var flera reaktorer ur drift för planerade och förlängda revisioner och andra fel. Energimyndigheten
        pekar på det som en av förklaringarna till att priserna steg redan i september. När reaktorerna kommer tillbaka
        ökar utbudet, vilket kan dämpa priset.
      </p>

      <h2>3. Höga gaspriser i Europa</h2>
      <p>
        Sverige är sammankopplat med resten av Europa och har en gemensam elmarknad. I många länder sätts elpriset ofta av
        gaskraftverk, och gaspriset är högt. Svenska kraftnät nämner gasbrist och oron i omvärlden – situationen i Ukraina
        och Mellanöstern – som orsaker. Det slår hårdast mot södra Sverige, som har flest kablar till kontinenten.
      </p>

      <h2>4. Elen kommer inte fram från norr</h2>
      <p>
        Det mesta av elen produceras i norra Sverige, men den används mest i söder. När ledningarna söderut är fullt
        belastade stannar den billiga elen i norr, och södra Sverige får ett högre pris. Därför kan priset skilja flera
        kronor mellan elområde 1 och 4 samma timme. Läs mer i{" "}
        <Link href="/guider/elomraden-se1-se4">guiden om elområden SE1–SE4</Link>.
      </p>

      <h2>5. Kyla och vindstilla</h2>
      <p>
        När det är kallt behöver fler hus värme samtidigt, och efterfrågan stiger. Är det dessutom vindstilla ger
        vindkraften lite el. Det är då de riktigt dyra timmarna kommer – oftast på morgonen och tidig kväll, när alla
        använder el på samma gång.
      </p>

      <Callout title="Högt pris betyder inte elbrist" tone="butter">
        <p>
          Både Energimyndigheten och Svenska kraftnät bedömer att det finns el så att det räcker i vinter. Risken för
          effektbrist är låg. Det som är förhöjt är risken för perioder med höga priser. Det är två olika saker som ofta
          blandas ihop.
        </p>
      </Callout>

      <h2>Hur blir elpriset resten av vintern?</h2>
      <p>
        Ingen vet säkert. Energimarknadsinspektionen skriver att det som behövs för lägre priser är en regnig och blåsig
        period som fyller på magasinen, mer vindkraft och god tillgång på kärnkraft. En kall och vindstilla vinter kan i
        stället ge ännu högre toppar. Se veckans prognos och dagens priser på sidan om{" "}
        <Link href="/elpris">elpriset i dag och i morgon</Link>.
      </p>

      <h2>Det här kan du göra</h2>
      <p>Du kan inte påverka spotpriset, men du kan påverka hur mycket det kostar dig:</p>
      <ul>
        <li>
          <strong>Använd mindre.</strong> Uppvärmningen är den stora posten.{" "}
          <Link href="/guider/sanka-temperaturen-inomhus">En grad lägre inomhus sparar runt fem procent</Link> av energin
          till värmen.
        </li>
        <li>
          <strong>Flytta i tid.</strong> Skillnaden mellan dyraste och billigaste timmen är störst när priset är högt.{" "}
          <Link href="/guider/flytta-elforbrukningen-till-billiga-timmar">Så flyttar du förbrukningen</Link>.
        </li>
        <li>
          <strong>Se över avtalet.</strong> Läs{" "}
          <Link href="/guider/fast-eller-rorligt-elpris">fast eller rörligt elpris</Link> innan du låser in ett pris
          mitt i en dyr period.
        </li>
        <li>
          <strong>Kolla elstödet.</strong>{" "}
          <Link href="/guider/elstod-hogkostnadsskydd">Så fungerar högkostnadsskyddet</Link> och så räknar du ut vad du
          får.
        </li>
      </ul>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/nyhetsarkiv/2026/hogre-elpriser-i-september--vad-betyder-det-infor-vintern/">
            Högre elpriser i september – vad betyder det inför vintern?
          </a>{" "}
          (oktober 2026)
        </li>
        <li>
          Svenska kraftnät:{" "}
          <a href="https://www.svk.se/om-kraftsystemet/vintern-2026-2027/elpriser-vintern-2026-2027/">
            Elpriser vintern 2026–2027
          </a>
        </li>
        <li>
          Energimarknadsinspektionen:{" "}
          <a href="https://ei.se/om-oss/nyheter/2026/2026-09-18-sa-kan-du-paverka-din-elkostnad">
            Så kan du påverka din elkostnad
          </a>
        </li>
        <li>
          Regeringen:{" "}
          <a href="https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-hogkostnadsskyddet-for-el/">
            Frågor och svar om högkostnadsskyddet för el
          </a>{" "}
          (snittpriser för oktober och november)
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Varför är elen dyrare i södra Sverige?",
            a: "Det mesta av elen produceras i norr men används i söder, och ledningarna däremellan räcker inte alltid. Södra Sverige är dessutom mer sammankopplat med kontinenten, där gaspriset ofta sätter elpriset.",
          },
          {
            q: "Finns det risk för elbrist i vinter?",
            a: "Energimyndigheten och Svenska kraftnät bedömer risken för effektbrist som låg. Det som är förhöjt är risken för perioder med höga priser.",
          },
          {
            q: "När på dygnet är elen dyrast?",
            a: "Oftast på vardagsmorgnar och tidiga kvällar, när många använder el samtidigt. Natten och mitt på dagen är ofta billigare. Priserna för nästa dygn publiceras varje eftermiddag.",
          },
        ]}
      />
    </ArticlePage>
  );
}
