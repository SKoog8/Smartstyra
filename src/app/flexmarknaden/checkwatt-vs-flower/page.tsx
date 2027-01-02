import Link from "next/link";
import Logga from "@/components/Logga";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import Faq from "@/components/Faq";
import FlexDetaljJamfor from "@/components/flex/FlexDetaljJamfor";
import { FlexBreadcrumb, FlexNav, datum } from "@/components/flex/FlexNav";
import { pageMetadata } from "@/lib/metadata";
import { leverantor } from "@/lib/flex";

export const metadata = pageMetadata(
  "CheckWatt eller Flower? Skillnaderna förklarade",
  "CheckWatt eller Flower Hub för hembatteriet: rörlig eller fast ersättning, avgifter, hårdvara, krav på elavtal och vilka växelriktare som fungerar.",
  "/flexmarknaden/checkwatt-vs-flower"
);

export default function CheckwattVsFlowerPage() {
  const cw = leverantor("checkwatt")!;
  const fl = leverantor("flower")!;
  const niva = fl.fastNiva!;
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <FlexBreadcrumb steg={[{ name: "CheckWatt eller Flower", path: "/flexmarknaden/checkwatt-vs-flower" }]} />
      <PageIntro eyebrow="Flexmarknaden" title="CheckWatt eller Flower?">
        Två aggregatorer för hembatterier med helt olika upplägg: rörlig ersättning med avgift, eller fast belopp per kW.
      </PageIntro>
      <FlexNav aktiv="" />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <section className="article max-w-3xl">
          <p>
            <strong>
              CheckWatt fungerar med fler växelriktare och låter dig ofta behålla elavtalet, medan Flower betalar ett fast
              belopp per kW men kräver en egen hub och elavtalet Rebel Flex.
            </strong>{" "}
            Vilken som passar beror mest på vilket system du har och om du vill byta elavtal.
          </p>

          <h2>De fem stora skillnaderna</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>
                    <Logga namn="checkwatt" hojd={18} alt="CheckWatt" className="rounded-[4px] bg-white px-2 py-1" />
                  </th>
                  <th>
                    <Logga namn="flower" hojd={18} alt="Flower" className="rounded-[4px] bg-white px-2 py-1" />
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Ersättning</td>
                  <td>Rörlig, följer marknaden</td>
                  <td>
                    Fast per kW och månad, {niva.krPerKw} kr i {niva.period}
                  </td>
                </tr>
                <tr>
                  <td>Löpande avgifter</td>
                  <td>60 kr/mån och 20 % av ersättningen</td>
                  <td>Inga angivna utöver hubben</td>
                </tr>
                <tr>
                  <td>Hårdvara</td>
                  <td>CM10-dosa via partnerföretag</td>
                  <td>Flower Hub, 13 125 kr inkl. moms plus installation</td>
                </tr>
                <tr>
                  <td>Elavtal</td>
                  <td>Ett hundratal godkända elhandelsbolag</td>
                  <td>Kräver Rebel Flex med timpris</td>
                </tr>
                <tr>
                  <td>Växelriktare</td>
                  <td>Ett tjugotal märken</td>
                  <td>Huawei, SAJ och Sungrow</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Räkneexempel: 10 kW i november 2026</h2>
          <p>
            Hos Flower ger 10 kW {niva.krPerKw} × 10 = {(niva.krPerKw * 10).toLocaleString("sv-SE")} kronor för månaden. Hos
            CheckWatt beror beloppet på marknaden. Svenska kraftnät betalade i snitt 2,8 euro per MW och timme för FCR-D upp och
            1,9 för FCR-D ned i november 2026. Säljs 10 kW i båda hela månaden blir det, med 11 kronor per euro, ungefär 0,01 ×
            720 × 4,7 × 11 ≈ 370 kronor före CheckWatts avgifter. Det är ett tak för de två tjänsterna, inte ett utfall. Räkna med
            dina egna siffror i <Link href="/flexmarknaden/kalkylator">kalkylatorn</Link>.
          </p>
          <p>
            Flowers nivå ändras varje månad, och var 60 kronor per kW i oktober 2026. Hubben kostar dessutom pengar i början.
            Vad CheckWatts dosa kostar bestämmer partnerföretaget som installerar den.
          </p>

          <h2>Välj CheckWatt om</h2>
          <ul>
            <li>din växelriktare inte är Huawei, SAJ eller Sungrow</li>
            <li>du vill behålla ditt elhandelsbolag och det finns på CheckWatts lista</li>
            <li>du vill att batteriet också används för egen solel och lokal flex</li>
          </ul>
          <h2>Välj Flower om</h2>
          <ul>
            <li>du har en kompatibel Huawei, SAJ eller Sungrow och vill veta beloppet i förväg varje månad</li>
            <li>du kan tänka dig elavtalet Rebel Flex</li>
            <li>du är nöjd med att batteriet bara används för stödtjänster</li>
          </ul>
        </section>

        <h2 className="mt-12 mb-4 text-2xl sm:text-3xl font-extrabold text-ink">Alla villkor sida vid sida</h2>
        <FlexDetaljJamfor valda={[cw, fl]} />
        <p className="mt-3 text-sm text-ink/70">
          Kontrollerat senast {datum(cw.verifierad)}. Jämför med fler i <Link href="/flexmarknaden/jamfor?val=checkwatt,flower,tibber,greenely" className="underline">jämförelsen</Link>.
        </p>

        <section className="article max-w-3xl mt-12">
          <h2>Källor</h2>
          <ul>
            {[...cw.kallor, ...fl.kallor].map((k) => (
              <li key={k.url}>
                <a href={k.url}>{k.titel}</a>
              </li>
            ))}
            <li>
              Svenska kraftnät: <a href="https://mimer.svk.se/PrimaryRegulation/PrimaryRegulationIndex">Mimer, primärreglering</a>
            </li>
          </ul>
          <Faq
            title="Vanliga frågor"
            items={[
              {
                q: "Kan jag ha både CheckWatt och Flower?",
                a: "Nej, inte på samma batteri. Batteriet kan bara styras av en tjänst åt gången, och båda tar över styrningen när batteriet deltar i stödtjänster.",
              },
              {
                q: "Vilken ger mest pengar?",
                a: "Det går inte att säga i förväg. Flowers fasta nivå var 88 kronor per kW i november 2026 och 60 kronor i oktober. CheckWatts ersättning följer marknaden, och marknadspriserna har sjunkit kraftigt sedan 2024.",
              },
              {
                q: "Har någon av dem bindningstid?",
                a: "Nej. CheckWatt har ingen bindningstid för villor och upp till en veckas uppsägning. Flower har ingen bindningstid.",
              },
            ]}
          />
        </section>
      </main>
      <Footer />
    </div>
  );
}
