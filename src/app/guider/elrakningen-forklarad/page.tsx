import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("elrakningen-forklarad");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Elräkningen består av två delar: elhandeln, där du betalar för själva elen, och elnätet, där du betalar för att
          elen transporteras hem till dig. Ovanpå det kommer energiskatt och 25 procent moms.
        </strong>{" "}
        Spotpriset som syns i nyheterna är alltså bara en del av vad du betalar per kWh. Så här läser du räkningen – och
        så räknar du fram vad en kilowattimme faktiskt kostar dig.
      </p>

      <h2>Elhandeln: det du kan välja själv</h2>
      <p>Elhandelsfakturan kommer från den elhandlare du har valt. Den innehåller:</p>
      <ul>
        <li>
          <strong>Elpriset</strong> – spotpriset från elbörsen (per kvart eller som snitt per månad) eller ditt fasta pris.
        </li>
        <li>
          <strong>Påslag</strong> – elhandlarens tillägg per kWh. Ibland ingår kostnader för elcertifikat och
          ursprungsgarantier här, ibland står de som egna rader.
        </li>
        <li>
          <strong>Månadsavgift</strong> – en fast avgift, oavsett hur mycket el du använder.
        </li>
      </ul>
      <p>
        Den här delen kan du påverka genom att{" "}
        <Link href="/guider/byta-elavtal">byta elavtal</Link> eller avtalsform.
      </p>

      <h2>Elnätet: det du inte kan välja</h2>
      <p>
        Elnätsfakturan kommer från nätbolaget som äger ledningarna där du bor. Det kan du inte byta. Den innehåller
        oftast:
      </p>
      <ul>
        <li>
          <strong>Fast avgift</strong> – beror på hur stor huvudsäkring du har.{" "}
          <Link href="/guider/sanka-huvudsakringen">Kan du sänka huvudsäkringen?</Link>
        </li>
        <li>
          <strong>Överföringsavgift</strong> – ett pris per kWh du använder.
        </li>
        <li>
          <strong>Effektavgift</strong> – hos vissa nätbolag, efter hur hög din högsta förbrukning är.{" "}
          <Link href="/guider/effektavgift-natbolag">Se vilka nätbolag som har effektavgift</Link>.
        </li>
        <li>
          <strong>Energiskatt</strong> – tas ut via nätbolaget, per kWh.
        </li>
      </ul>
      <p>
        Vissa elbolag skickar en gemensam faktura för elhandel och elnät, men det är fortfarande två avtal med två olika
        bolag.
      </p>

      <h2>Energiskatten 2026</h2>
      <p>
        Energiskatten på el är <strong>36,0 öre per kWh</strong> under 2026, enligt Skatteverket. Med moms blir det 45
        öre. Den sänktes från 43,9 öre vid årsskiftet. I vissa kommuner i norra Sverige är skatten 9,6 öre lägre per kWh.
      </p>
      <p>
        Inför 2027 har regeringen föreslagit att skatten ska ligga kvar på 36,0 öre i stället för att räknas upp med
        inflationen. När detta skrivs har vi inte kunnat bekräfta det slutliga beslutet, så kontrollera den aktuella
        nivån hos Skatteverket.
      </p>

      <h2>Räkna ut ditt totala pris per kWh</h2>
      <Callout title="Räkneexempel: en vintermånad i elområde 3">
        <p>
          Antaganden: spotpris 1,50 kr/kWh, påslag 0,05 kr/kWh, överföringsavgift 0,30 kr/kWh och energiskatt 0,36
          kr/kWh, alla exklusive moms. Påslag och överföringsavgift varierar mellan bolagen – ta dina egna från fakturorna.
        </p>
        <p>
          1,50 + 0,05 + 0,30 + 0,36 = 2,21 kronor. Med 25 procent moms blir det <strong>2,76 kronor per kWh</strong>.
          Lägg till månadsavgiften och den fasta nätavgiften, delat på hur många kWh du använde, så får du det verkliga
          snittpriset.
        </p>
        <p>
          Lägg märke till att bara 1,50 av 2,21 kronor är spotpris. Resten betalar du oavsett när du använder elen.
        </p>
      </Callout>
      <p>
        Det enklaste sättet att få fram ditt verkliga pris: lägg ihop elhandelsfakturan och elnätsfakturan för en månad
        och dela med antalet kWh. Det priset är det du sparar på varje kWh du inte använder – och det är det du ska
        räkna med i <Link href="/kalkylator">kalkylatorn</Link>.
      </p>

      <h2>Vanliga frågor om fakturan</h2>
      <h3>Varför är fakturan högre än spotpriset gånger förbrukningen?</h3>
      <p>
        För att påslag, elnät, energiskatt och moms kommer ovanpå. Med låga spotpriser kan de delarna vara mer än hälften
        av räkningen.
      </p>
      <h3>Varför stämmer inte mitt månadspris med snittpriset på elbörsen?</h3>
      <p>
        Månadspriset är volymvägt. Det betyder att timmar då elbolagets kunder använder mycket el väger tyngre. På vintern
        sammanfaller det ofta med de dyra timmarna, så ditt månadspris blir ofta något högre än det enkla snittet.
      </p>
      <h3>Var syns elstödet?</h3>
      <p>
        Inte på fakturan. Högkostnadsskyddet betalas ut av Försäkringskassan direkt till dig.{" "}
        <Link href="/guider/elstod-hogkostnadsskydd">Så fungerar elstödet</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Skatteverket:{" "}
          <a href="https://www.skatteverket.se/foretag/skatterochavdrag/punktskatter/energiskatter/skattpael">
            Skatt på el
          </a>
        </li>
        <li>
          Regeringen:{" "}
          <a href="https://regeringen.se/rattsliga-dokument/departementsserien-och-promemorior/2026/03/slopad-indexering-av-energiskatten-pa-el/">
            Slopad indexering av energiskatten på el
          </a>{" "}
          (promemoria, mars 2026)
        </li>
        <li>
          Energimarknadsinspektionen:{" "}
          <a href="https://ei.se/om-oss/nyheter/2026/2026-09-18-sa-kan-du-paverka-din-elkostnad">
            Så kan du påverka din elkostnad
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur mycket är energiskatten på el 2026?",
            a: "36,0 öre per kWh exklusive moms, eller 45 öre med moms, enligt Skatteverket. I vissa kommuner i norra Sverige är den 9,6 öre lägre.",
          },
          {
            q: "Varför får jag två elräkningar?",
            a: "För att du har två avtal: ett med elhandlaren som säljer elen och ett med nätbolaget som äger ledningarna. Vissa bolag samlar dem på en faktura.",
          },
          {
            q: "Vilken del av elräkningen kan jag påverka?",
            a: "Elhandeln, genom att välja avtal och elhandlare, och förbrukningen, genom att använda mindre el eller flytta den till billiga timmar. Nätavgiften kan du ibland sänka genom en mindre huvudsäkring eller genom att undvika effekttoppar.",
          },
        ]}
      />
    </ArticlePage>
  );
}
