import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("varfor-ar-elrakningen-sa-hog");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>Elräkningen består av två delar: elhandeln, där du betalar för själva elen, och elnätet, där du betalar
        för att elen transporteras hem till dig.</strong> Ovanpå båda kommer energiskatt och moms. När räkningen plötsligt
        blir hög beror det nästan alltid på en av tre saker: du har använt mer el, elen har kostat mer per kilowattimme,
        eller ditt avtal har ändrats. Så här tar du reda på vilken.
      </p>

      <h2>Steg 1: Titta på antalet kilowattimmar</h2>
      <p>
        Fakturan ska enligt Konsumenternas energimarknadsbyrå visa din förbrukning i kilowattimmar och vilken period den
        gäller. Jämför med samma månad förra året, inte med förra månaden. En villa med elvärme använder flera gånger mer
        el i januari än i juli, så en decemberfaktura blir alltid högre än en oktoberfaktura. Hur spotpriset har ändrats jämfört med i fjol
        ser du i <Link href="/elpris/historik">elpriset per månad sedan 2023</Link>.
      </p>
      <ul>
        <li>
          <strong>Samma antal kWh som förra året?</strong> Då är det priset som har stigit – gå till steg 2.
        </li>
        <li>
          <strong>Fler kWh?</strong> Det har varit kallare, någon ny apparat drar, eller något går när det inte borde.
          Se <Link href="/guider/normal-elforbrukning-villa">vad som är normal förbrukning för en villa</Link> och{" "}
          <Link href="/guider/mat-din-elforbrukning">så hittar du det som drar mest</Link>.
        </li>
      </ul>

      <h2>Steg 2: Läs elhandelsfakturan</h2>
      <p>Sedan 2025 ska elhandelsfakturan visa priset uppdelat i delar. Beroende på avtal ser du:</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Avtal</th>
              <th>Det här ska stå på fakturan</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Fast pris</td>
              <td>Fast elpris, fast avgift, moms</td>
            </tr>
            <tr>
              <td>Rörligt månadspris</td>
              <td>Medelspotpris, rörliga kostnader, fasta påslag, fast avgift, moms</td>
            </tr>
            <tr>
              <td>Kvarts- eller timpris</td>
              <td>Spotpris, rörliga kostnader, fasta påslag, fast avgift, moms</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Med rörligt pris är det spotpriset som har drivit upp räkningen den här hösten. I november låg medelpriset enligt
        regeringen på cirka 1,85 kr/kWh i elområde 3 och 2,64 kr/kWh i elområde 4, före skatt och påslag. I påslag och
        rörliga kostnader kan det ingå elcertifikat, ursprungsgarantier och avgifter till elbörsen. Den fasta avgiften
        brukar enligt Energimarknadsbyrån ligga på 100–500 kr per år.
      </p>

      <h2>Steg 3: Läs elnätsfakturan</h2>
      <ul>
        <li>
          <strong>Fast avgift (abonnemang)</strong> – beror på hur stor huvudsäkring du har.
        </li>
        <li>
          <strong>Överföringsavgift</strong> – betalas per kilowattimme. Ju mer el, desto mer.
        </li>
        <li>
          <strong>Effektavgift</strong> – finns hos vissa nätbolag och tar betalt för dina högsta toppar.{" "}
          <Link href="/guider/effektavgift">Har ditt nätbolag effektavgift?</Link>
        </li>
        <li>
          <strong>Energiskatt</strong> – 36 öre per kWh exklusive moms 2026, cirka 45 öre med moms. Den följer
          förbrukningen.
        </li>
        <li>
          <strong>Statliga avgifter</strong> – nätövervakning, elberedskap och elsäkerhet, sammanlagt knappt 140 kr per
          år 2026.
        </li>
      </ul>

      <h2>Fyra vanliga orsaker till en oväntat hög räkning</h2>
      <ol>
        <li>
          <strong>Avtalet har löpt ut.</strong> Ett fastprisavtal som tar slut kan förlängas automatiskt till andra
          villkor. Kolla vad som står i avtalet och på fakturan.
        </li>
        <li>
          <strong>Du har ett anvisat avtal.</strong> Om du inte har valt elhandlare själv utser nätbolaget ett åt dig.
          Energimarknadsbyrån skriver att anvisade avtal ofta har högre pris och sämre villkor och att du bör byta så snart
          som möjligt.
        </li>
        <li>
          <strong>Elpatronen eller tillsatsvärmen har gått.</strong> Står värmepumpens kurva för högt eller har pumpen
          larmat kan elpatronen ha tagit över. Läs om att{" "}
          <Link href="/guider/stall-in-varmekurvan-nibe">ställa in värmekurvan</Link>.
        </li>
        <li>
          <strong>Elbilen laddar vid fel tid.</strong> Med kvartspris kostar kvällsladdning betydligt mer än nattladdning
          en dyr dag. <Link href="/guider/flytta-elforbrukningen-till-billiga-timmar">Så flyttar du förbrukningen</Link>.
        </li>
      </ol>
      <Callout title="Räkneexempel: pris eller förbrukning?" tone="butter">
        <p>
          Antag att du använde 2 500 kWh i november förra året och 2 500 kWh i år, men att elhandelsfakturan har ökat
          med 2 000 kr. Då har förbrukningen inte ändrats – priset per kWh har stigit med 2 000 / 2 500 = 0,80 kr. Har
          du i stället använt 3 300 kWh och priset är detsamma, har förbrukningen ökat med en tredjedel. Siffrorna är
          exempel – räkna med dina egna.
        </p>
      </Callout>

      <h2>Tror du att något är fel?</h2>
      <p>
        Kontakta först elhandlaren eller nätbolaget – den som har skickat fakturan. Misstänker du att elmätaren visar fel
        är det nätbolaget som ansvarar för den. Konsumenternas energimarknadsbyrå har en klagoguide som visar hur du går
        vidare. Fakturaavgift får inte tas ut. Kan du få stöd för höga priser? Läs om{" "}
        <Link href="/guider/hogkostnadsskydd-el">högkostnadsskyddet för el</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Konsumenternas energimarknadsbyrå:{" "}
          <a href="https://www.energimarknadsbyran.se/el/dina-elavtal-och-kostnader/fakturering-och-betalning/elrakningen/">
            Elräkningen
          </a>
          ,{" "}
          <a href="https://www.energimarknadsbyran.se/el/dina-elavtal-och-kostnader/fakturering-och-betalning/priskomponenter/">
            Priskomponenter
          </a>{" "}
          och{" "}
          <a href="https://www.energimarknadsbyran.se/el/dina-elavtal-och-kostnader/elnatsavtalet/natavgifter/">
            Nätavgifter
          </a>
        </li>
        <li>
          Konsumenternas energimarknadsbyrå:{" "}
          <a href="https://www.energimarknadsbyran.se/el/dina-elavtal-och-kostnader/elhandelsavtalet/valja-elavtal/">
            Välja elavtal
          </a>{" "}
          (anvisat avtal)
        </li>
        <li>
          Skatteverket:{" "}
          <a href="https://www.skatteverket.se/foretag/skatterochavdrag/punktskatter/energiskatter/skattpael">
            Skatt på el
          </a>
        </li>
        <li>
          Regeringen:{" "}
          <a href="https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-hogkostnadsskyddet-for-el/">
            Frågor och svar om högkostnadsskyddet för el
          </a>{" "}
          (medelpriser november 2026)
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Varför får jag två elräkningar?",
            a: "Elhandeln och elnätet är olika företag. Elhandlaren tar betalt för elen och nätbolaget för transporten. Vissa elhandlare samfakturerar, men oftast kommer två fakturor.",
          },
          {
            q: "Varför är elräkningen högre i december än i oktober?",
            a: "Både förbrukningen och priset brukar vara högre på vintern. En villa med elvärme använder flera gånger mer el i de kallaste månaderna än på sommaren.",
          },
          {
            q: "Kan jag sänka elnätsavgiften?",
            a: "Du kan inte byta nätbolag, men du kan ibland sänka den fasta avgiften genom en mindre huvudsäkring och minska överföringsavgiften genom att använda mindre el.",
          },
        ]}
      />
    </ArticlePage>
  );
}
