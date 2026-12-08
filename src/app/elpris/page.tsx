import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import Elpris from "@/components/Elpris";
import Faq from "@/components/Faq";
import { AreaOverview, NowSentence } from "@/components/ElprisSummary";
import { pageMetadata } from "@/lib/metadata";
import { AREAS, areaPath, getElpris, getTodayTomorrow, longDate, swedishDate, swedishHour } from "@/lib/elpris";
import outlook from "../../../data/veckoprognos.json";

// Sidan byggs om var 15:e minut, så att dagens priser och "just nu" finns i HTML-koden som sökmotorerna läser.
// Det sköts av Vercel – ingen AI är inblandad.
export const revalidate = 900;

export const metadata = pageMetadata(
  "Elpris idag – dagens spotpris per timme, SE1–SE4",
  "Elpriset idag och imorgon i SE1, SE2, SE3 och SE4, timme för timme. Se vad elen kostar just nu, billigaste och dyraste timmen och när elbilen ska laddas.",
  "/elpris"
);

export default async function ElprisPage() {
  const today = swedishDate(0);
  const hour = swedishHour();
  const [se3, ...areaDays] = await Promise.all([
    getElpris("SE3"),
    ...AREAS.map((a) => getTodayTomorrow(a.id)),
  ]);
  const days = Object.fromEntries(
    AREAS.map((a, i) => [a.id, areaDays[i].today?.date === today ? areaDays[i].today : null])
  ) as Parameters<typeof AreaOverview>[0]["days"];
  const se3Today = days.SE3;
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <PageIntro eyebrow="Elpris idag" title={`Elpriset idag, ${longDate(today)}`}>
        {se3Today ? (
          <NowSentence area="SE3" day={se3Today} hour={hour} />
        ) : (
          "Välj ditt elområde och se när elen är billigast – så vet du när elbilen, varmvattnet och tvätten ska gå."
        )}
      </PageIntro>
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <section className="article max-w-3xl mb-12">
          <AreaOverview days={days} hour={hour} />
          <p className="text-sm text-ink/60">
            Elpris per timme i ditt område:{" "}
            {AREAS.map((a, i) => (
              <span key={a.id}>
                {i > 0 && " · "}
                <Link href={areaPath(a.id)}>
                  {a.id} {a.city}
                </Link>
              </span>
            ))}
            . Spotpris från elbörsen – elnät, energiskatt och elhandlarens påslag tillkommer. Hur priset har
            varierat tidigare: <Link href="/elpris/historik">elpris per månad sedan 2023</Link>.
          </p>
        </section>

        <Elpris
          outlook={outlook.to >= today && outlook.from <= today ? outlook : null}
          initial={se3}
          initialDate={today}
        />

        <section className="article max-w-3xl mt-16">
          <h2>Så använder du elpriset</h2>
          <p>
            Elpriset för nästa dygn bestäms på elbörsen dagen innan och publiceras strax efter lunch. Sedan oktober
            2025 sätts priset per kvart, och här visar vi snittet för varje timme. Med ett elavtal med{" "}
            <Link href="/guider/kvartspris">kvartspris</Link> eller timpris betalar du det priset för den el du använder
            – då lönar det sig att flytta förbrukning till de billiga timmarna.
          </p>
          <ul>
            <li>
              <strong>Elbilen:</strong> ladda i det billigaste fönstret. Låt helst laddboxen eller elhandlarens app sköta
              det automatiskt – <Link href="/guider/smart-laddning-elbil-tibber">så laddar du smart</Link>.
            </li>
            <li>
              <strong>Varmvattnet:</strong> en varmvattenberedare kan värma under natten och hålla värmen hela dagen.{" "}
              <Link href="/guider/styr-varmvattenberedaren-med-kontaktor">Så styr du beredaren</Link>.
            </li>
            <li>
              <strong>Värmen:</strong> huset håller värmen i flera timmar, så värmepumpen kan vila under de dyraste
              timmarna. <Link href="/guider/styr-bergvarmepumpen-efter-elpriset">Så styr du värmepumpen</Link>.
            </li>
            <li>
              <strong>Disk och tvätt:</strong> använd fördröjd start eller ett{" "}
              <Link href="/produkter/smarta-uttag">smart uttag</Link>.
            </li>
          </ul>
          <h2>Vilket elområde bor jag i?</h2>
          <p>
            Sverige är indelat i fyra elområden. SE1 är norra Norrland, SE2 södra Norrland, SE3 Svealand och större
            delen av Götaland, och SE4 Skåne och södra Småland. Elområdet står på din elfaktura. Priset är oftast lägst
            i norr, där mycket el produceras, och högst i söder.
          </p>

          <Faq
            title="Vanliga frågor om elpriset"
            items={[
              {
                q: "Vad ingår i priset som visas?",
                a: "Spotpriset från elbörsen, med eller utan moms beroende på vad du väljer. Elhandlarens påslag, elnätsavgiften och energiskatten tillkommer, så det du betalar totalt per kWh är högre.",
              },
              {
                q: "När kommer morgondagens elpris?",
                a: "Elbörsen räknar fram priserna för nästa dygn strax efter lunch. De brukar synas här runt klockan 13, och sidan uppdateras var 15:e minut.",
              },
              {
                q: "Finns det en prognos för hela veckan?",
                a: "Priset är bara bestämt för i dag och i morgon. Längre fram finns bara bedömningar. Vi sammanfattar Tibbers veckoprognos per elområde, och under rubriken Så brukar veckan se ut visar vi snittet för varje veckodag de senaste veckorna.",
              },
              {
                q: "Lönar det sig att flytta förbrukningen?",
                a: "Ja, om du har ett elavtal med kvartspris eller timpris och prisskillnaden under dygnet är stor. Räkna på ditt eget hus i kalkylatorn.",
              },
            ]}
          />
          <p>
            Är elpriset högt? Läs <Link href="/guider/hogt-elpris-sank-elrakningen">10 sätt att sänka elräkningen</Link>,{" "}
            <Link href="/guider/hogkostnadsskydd-el">hur högkostnadsskyddet fungerar</Link> och{" "}
            <Link href="/guider/elomraden-se1-se4">varför elpriset skiljer sig mellan elområdena</Link>.
          </p>
          <p>
            Funderar du på elavtal? <Link href="/elavtal">Jämför elbolagen med kvartspris</Link>. Vill du veta vad som
            passar just ditt hus? <Link href="/ditt-hus">Gör en elplan för ditt hus</Link> eller{" "}
            <Link href="/kalkylator">räkna på besparingen</Link>.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
