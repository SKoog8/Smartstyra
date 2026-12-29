import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("stall-in-varmekurvan-thermia");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Värmekurvan är den inställning som bestämmer hur varmt vatten Thermia-värmepumpen skickar ut i element eller
          golvvärme vid olika utetemperaturer.
        </strong>{" "}
        Står den för högt blir huset varmare än det behöver, och det syns på elräkningen. Enligt Energimyndigheten
        minskar energin för uppvärmning med ungefär fem procent för varje grad du sänker inomhus. Så här ställer du in
        kurvan på Thermias pumpar med pekskärm, till exempel Atlas, Calibra och Calibra E.
      </p>

      <h2>Så fungerar värmekurvan hos Thermia</h2>
      <p>
        Pumpen mäter utetemperaturen och räknar ut en framledningstemperatur – temperaturen på vattnet ut till
        värmesystemet. Ju kallare ute, desto varmare vatten. Thermia anger kurvan med en enda siffra:{" "}
        <strong>värmekurva 40 betyder att framledningen är 40 °C när det är 0 °C ute</strong>.
      </p>
      <ul>
        <li>
          <strong>Fabriksinställningen är 40.</strong> Enligt Thermia passar den många hus med radiatorer.
        </li>
        <li>
          <strong>Med golvvärme är standarden 30.</strong> 40 är enligt Thermia generellt olämpligt för golvvärme.
        </li>
        <li>
          <strong>Kurvan kan finjusteras vid sju olika utetemperaturer</strong>, så du kan höja eller sänka den bara
          där det behövs.
        </li>
      </ul>

      <h2>Komforthjulet eller kurvan – vad ska du ändra?</h2>
      <p>
        På startskärmen finns komfortinställningen, det som Thermia kallar komforthjulet. Varje steg höjer eller
        sänker inomhustemperaturen ungefär 1 °C, genom att hela kurvan flyttas 2–3 °C. Det är rätt verktyg för små,
        tillfälliga ändringar.
      </p>
      <p>
        Behöver du mer än ±3 steg på komforthjulet, eller är det för kallt bara när det är riktigt kallt ute, är det
        kurvan som ska justeras. Thermia skriver själva att en varaktig höjning ska göras på värmekurvan, inte med
        komforthjulet.
      </p>

      <h2>Ställ in kurvan steg för steg</h2>
      <ol>
        <li>Öppna menyskärmen från startskärmen och välj värmen.</li>
        <li>Bläddra vidare tills grafen med värmekurvan visas.</li>
        <li>
          <strong>Hela kurvan:</strong> när kurvindikatorn (siffran, till exempel 40) lyser ändrar du hela kurvan med
          pilarna.
        </li>
        <li>
          <strong>En enskild punkt:</strong> när kurvindikatorn inte lyser flyttar du en punkt i taget, till exempel
          bara vid −15 °C.
        </li>
        <li>Bekräfta ändringen.</li>
      </ol>
      <p>
        Knapparnas symboler och menyernas namn kan skilja mellan modeller och programversioner. Kontrollera i
        bruksanvisningen till just din pump.
      </p>

      <h2>Så hittar du rätt nivå</h2>
      <ul>
        <li>
          <strong>Ändra lite i taget.</strong> Thermias tumregel: för att höja inomhustemperaturen 1 °C behöver
          framledningen höjas 2–3 °C med radiatorer och 1–2 °C med golvvärme.
        </li>
        <li>
          <strong>För kallt bara när det är kallt ute?</strong> Höj punkterna vid de låga utetemperaturerna, inte hela
          kurvan.
        </li>
        <li>
          <strong>För varmt när det är milt?</strong> Sänk punkterna vid 5–10 °C.
        </li>
        <li>
          <strong>Vänta minst ett dygn</strong> innan du ändrar igen. Thermia påpekar att värmesystemet är trögt, och
          det kan ta upp till en dag innan du märker resultatet.
        </li>
      </ul>
      <Callout title="Räkneexempel: vad är en grad värd?">
        <p>
          Antag att värmepumpen använder 8 000 kWh el om året till uppvärmning och att elen kostar 2 kr/kWh med
          nätavgift, skatt och moms. Båda siffrorna är antaganden – byt mot dina egna.
        </p>
        <p>
          En grad lägre ger ungefär 5 % av 8 000 kWh = 400 kWh mindre per år, alltså runt 800 kr. Räkna på ditt eget
          hus i <Link href="/kalkylator">kalkylatorn</Link>.
        </p>
      </Callout>

      <h2>Glöm inte min- och maxgränserna</h2>
      <p>
        I värmeinställningarna ställer du också in lägsta och högsta framledningstemperatur. Med golvvärme är det extra
        viktigt: Thermia varnar för att fel inställda gränser kan skada golvet. Överskrid aldrig golvtillverkarens
        högsta rekommenderade temperatur. Hus med både golvvärme och radiatorer kan behöva en extra shuntgrupp för att
        få olika kurvor – det ordnar din installatör.
      </p>

      <h2>Prisstyrning med Smart Price</h2>
      <p>
        Thermias Smart Price i tjänsten MyThermia planerar pumpens drift efter spotpriset på Nord Pool. Det kräver att
        pumpen är uppkopplad och har tillräckligt ny programvara. Thermia rekommenderar ett elavtal med kvarts- eller
        timpris men kräver det inte. Ställ in kurvan först – prisstyrning flyttar värmen till billigare timmar, men
        rättar inte till en kurva som ger mer värme än huset behöver. Läs mer om att{" "}
        <Link href="/guider/styr-bergvarmepumpen-efter-elpriset">styra bergvärmepumpen efter elpriset</Link>.
      </p>
      <p>
        Visar pumpen ett fel? Läs om <Link href="/guider/thermia-ivt-larm-och-felkoder">larm och felkoder på Thermia och IVT</Link>.
        Har du en annan pump? Se guiderna för{" "}
        <Link href="/guider/stall-in-varmekurvan-nibe">NIBE</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-ivt">IVT</Link> och{" "}
        <Link href="/guider/stall-in-varmekurvan-ctc">CTC</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Thermia:{" "}
          <a href="http://login.thermia.se/umbraco/downloadFile.asp?dokfilid=6184">
            Bruksanvisning Atlas, Calibra, Calibra E och Calibra E Cool
          </a>{" "}
          (värmekurva, komfortinställningar, värmeinställningar)
        </li>
        <li>
          Thermia: <a href="https://www.thermia.se/varmepumpar/smarta-tjaenster/smart-price/">Smart Price</a>
        </li>
        <li>
          Thermia:{" "}
          <a href="https://www.thermia.se/kontakt-support/dokumentbank/">Dokumentbank med bruksanvisningar</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Vad betyder värmekurva 40 på Thermia?",
            a: "Att framledningstemperaturen, vattnet ut till elementen, är 40 °C när det är 0 °C ute. 40 är fabriksinställningen. Med golvvärme är standarden 30.",
          },
          {
            q: "Ska jag använda komforthjulet eller ändra kurvan?",
            a: "Komforthjulet för små och tillfälliga ändringar. Behöver du mer än ±3 steg, eller är det fel bara vid vissa utetemperaturer, ska kurvan justeras.",
          },
          {
            q: "Hur länge ska jag vänta mellan ändringarna?",
            a: "Minst ett dygn. Värmesystemet är trögt och det kan ta upp till en dag innan du märker resultatet, längre med golvvärme i betong.",
          },
        ]}
      />
    </ArticlePage>
  );
}
