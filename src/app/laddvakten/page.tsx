import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import Laddvakten from "@/components/Laddvakten";
import Faq from "@/components/Faq";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Laddvakten – vad kostar det att ladda elbilen i natt?",
  "Se billigaste tiden att ladda elbilen hemma. Räkna i kronor för hela laddningen och få mejl när den ryms inom din budget.",
  "/laddvakten",
  true
);

const FAQ = [
  {
    q: "Varför räknar Laddvakten på hela laddningen och inte bara den billigaste timmen?",
    a: "Bilen behöver ladda i flera timmar i sträck. Den billigaste enskilda kvarten kan ligga mitt i en annars dyr period, så Laddvakten letar upp den sammanhängande tid då hela laddningen blir billigast.",
  },
  {
    q: "Vad ingår i priset?",
    a: "Spotpriset, den rörliga elnätsavgiften, energiskatten och elhandlarens påslag, med 25 % moms. Fasta månadsavgifter och eventuell effektavgift ingår inte.",
  },
  {
    q: "När kommer morgondagens elpriser?",
    a: "Elbörsen publicerar morgondagens priser runt klockan 13. Innan dess kan Laddvakten bara räkna på den del av natten som har pris.",
  },
  {
    q: "Sparas mina uppgifter?",
    a: "Inställningarna sparas bara i din webbläsare. Om du startar en mejlbevakning sparar vi din e-post och dina inställningar tills du avslutar den.",
  },
];

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <PageIntro eyebrow="Laddvakten" title="Vad kostar 10 mil att ladda i natt?">
        Välj ditt elområde, hur långt du vill kunna köra och vad laddningen får kosta. Laddvakten hittar den billigaste
        tiden att ladda hemma.
      </PageIntro>
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <Laddvakten />

        <section className="article max-w-3xl mt-16">
          <h2>Så räknar Laddvakten</h2>
          <p>
            Laddvakten räknar först ut hur mycket el laddningen behöver: sträckan gånger bilens förbrukning, plus det
            som går förlorat som värme. Med laddeffekten blir det en laddtid. Sedan går den igenom alla möjliga
            starttider mellan din tidigaste start och klar-senast-tiden och väljer den där hela laddningen blir
            billigast. Är två tider lika billiga väljs den tidigaste.
          </p>
          <p>
            Priserna är elbörsens spotpriser för ditt elområde. Har du timpris räknar vi med timmens snitt; har du
            kvartspris med varje kvart för sig. Läs mer om{" "}
            <Link href="/elpris">dagens elpris</Link> och om{" "}
            <Link href="/lonar-sig-kvartspris">när kvartspris lönar sig</Link>.
          </p>
          <Faq title="Vanliga frågor om Laddvakten" items={FAQ} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
