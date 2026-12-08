import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import Elpris from "@/components/Elpris";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { HourTable, NowSentence } from "@/components/ElprisSummary";
import { pageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";
import { AREAS, areaPath, getElpris, isArea, longDate, swedishDate, swedishHour, type AreaId } from "@/lib/elpris";
import outlook from "../../../../data/veckoprognos.json";

// Byggs om var 15:e minut av Vercel, så att dagens och morgondagens priser alltid finns i HTML-koden.
export const revalidate = 900;
export const dynamicParams = false;

export function generateStaticParams() {
  return AREAS.map((a) => ({ area: a.id.toLowerCase() }));
}

// Egen text per elområde, så att sidorna inte bara är kopior av varandra.
const AREA_TEXT: Record<AreaId, { region: string; description: string; about: string[] }> = {
  SE1: {
    region: "norra Norrland",
    description:
      "Elpriset idag och imorgon i SE1 (Luleå, norra Norrland), timme för timme. Se vad elen kostar just nu och vilka timmar som är billigast och dyrast.",
    about: [
      "SE1 är det nordligaste elområdet och omfattar norra Norrland, bland annat Luleå och Kiruna. Här produceras mycket mer el än som används, framför allt i vattenkraftverken längs de stora älvarna.",
      "Därför är elpriset i SE1 ofta det lägsta i landet. Skillnaden mot södra Sverige uppstår när ledningarna söderut är fullt utnyttjade och elen inte kan föras vidare.",
    ],
  },
  SE2: {
    region: "södra Norrland och delar av norra Svealand",
    description:
      "Elpriset idag och imorgon i SE2 (Sundsvall, södra Norrland), timme för timme. Se vad elen kostar just nu och vilka timmar som är billigast och dyrast.",
    about: [
      "SE2 omfattar södra Norrland och delar av norra Svealand, bland annat Sundsvall och Östersund. Området har mycket vattenkraft och en växande mängd vindkraft.",
      "Precis som i SE1 produceras mer el än som används, så elpriset i SE2 är ofta lika lågt eller nästan lika lågt som i SE1.",
    ],
  },
  SE3: {
    region: "Svealand och större delen av Götaland",
    description:
      "Elpriset idag och imorgon i SE3 (Stockholm, Göteborg, Svealand), timme för timme. Se vad elen kostar just nu och vilka timmar som är billigast och dyrast.",
    about: [
      "SE3 är det största elområdet sett till antal invånare och omfattar Svealand och större delen av Götaland – bland annat Stockholm, Göteborg, Uppsala, Västerås, Örebro, Linköping och Jönköping.",
      "Här används mer el än som produceras, trots kärnkraften. Därför påverkas priset i SE3 både av hur mycket el som kan föras ner från norr och av elpriserna i grannländerna. Det är ofta högre än i SE1 och SE2.",
    ],
  },
  SE4: {
    region: "Skåne och södra Småland",
    description:
      "Elpriset idag och imorgon i SE4 (Malmö, Skåne), timme för timme. Se vad elen kostar just nu och vilka timmar som är billigast och dyrast.",
    about: [
      "SE4 är det sydligaste elområdet och omfattar Skåne och södra Småland, bland annat Malmö, Helsingborg och Karlskrona.",
      "Området producerar betydligt mindre el än det använder och har förbindelser till Danmark, Tyskland och Polen. Därför följer elpriset i SE4 ofta kontinenten och blir oftast det högsta i Sverige.",
    ],
  },
};

const toArea = (slug: string): AreaId | null => {
  const id = slug.toUpperCase();
  return isArea(id) ? id : null;
};

export async function generateMetadata({ params }: { params: Promise<{ area: string }> }) {
  const area = toArea((await params).area);
  if (!area) return {};
  const info = AREAS.find((a) => a.id === area)!;
  return pageMetadata(`Elpris ${area} idag – ${info.city}, timme för timme`, AREA_TEXT[area].description, areaPath(area));
}

export default async function AreaPage({ params }: { params: Promise<{ area: string }> }) {
  const area = toArea((await params).area);
  if (!area) notFound();
  const info = AREAS.find((a) => a.id === area)!;
  const text = AREA_TEXT[area];
  const today = swedishDate(0);
  const hour = swedishHour();
  const data = await getElpris(area);
  // Ett svar från i går kväll kan ha "i morgon" som är i dag – välj efter datum, inte efter fältnamn.
  const days = [data.today, data.tomorrow].filter((d) => d !== null);
  const todayDay = days.find((d) => d.date === today) ?? null;
  const tomorrowDay = days.find((d) => d.date > today) ?? null;
  const path = areaPath(area);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Elpris", item: `${SITE_URL}/elpris` },
            { "@type": "ListItem", position: 2, name: `Elpris ${area}`, item: `${SITE_URL}${path}` },
          ],
        }}
      />
      <PageIntro eyebrow={`Elpris ${area} · ${info.city}`} title={`Elpriset i ${area} idag, ${longDate(today)}`}>
        {todayDay ? (
          <NowSentence area={area} day={todayDay} hour={hour} />
        ) : (
          `Spotpriset i ${area}, ${text.region}, timme för timme i dag och i morgon.`
        )}
      </PageIntro>
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <Elpris
          outlook={outlook.to >= today && outlook.from <= today ? outlook : null}
          initial={data}
          initialDate={today}
          fixedArea
        />

        <section className="article max-w-3xl mt-16">
          <h2>Elpris i {area} per timme idag</h2>
          {todayDay ? (
            <HourTable day={todayDay} caption={`${area}, ${longDate(today)}`} />
          ) : (
            <p>Dagens priser saknas just nu. Försök igen om en stund.</p>
          )}

          <h2>Elpris i {area} imorgon</h2>
          {tomorrowDay ? (
            <HourTable day={tomorrowDay} caption={`${area}, ${longDate(tomorrowDay.date)}`} />
          ) : (
            <p>
              Morgondagens priser publiceras av elbörsen Nord Pool strax efter lunch, oftast runt klockan 13. Läs mer
              om <Link href="/guider/elpris-imorgon">när morgondagens elpris kommer</Link>.
            </p>
          )}

          <h2>Om elområde {area}</h2>
          {text.about.map((t) => (
            <p key={t.slice(0, 20)}>{t}</p>
          ))}
          <p>
            Priserna här är spotpriset från elbörsen. Det du betalar per kilowattimme blir högre: elhandlarens påslag,
            elnätsavgiften, <Link href="/guider/elskatt-2026-2027">energiskatten</Link> och moms tillkommer.{" "}
            <Link href="/guider/hur-mycket-av-elrakningen-ar-skatt">Så stor del av elräkningen är skatt</Link>.
          </p>
          <p>
            Andra elområden:{" "}
            {AREAS.filter((a) => a.id !== area).map((a, i) => (
              <span key={a.id}>
                {i > 0 && " · "}
                <Link href={areaPath(a.id)}>
                  Elpris {a.id} {a.city}
                </Link>
              </span>
            ))}
            . Alla områden på en gång: <Link href="/elpris">elpriset idag i hela Sverige</Link>. Tidigare månader:{" "}
            <Link href="/elpris/historik">elpris per månad sedan 2023</Link>.
          </p>

          <Faq
            title={`Vanliga frågor om elpriset i ${area}`}
            items={[
              {
                q: `Vad kostar elen just nu i ${area}?`,
                a: `Priset för den aktuella timmen står överst på sidan. Det är spotpriset från elbörsen, och sidan uppdateras var 15:e minut. Elhandlarens påslag, elnätet och energiskatten tillkommer.`,
              },
              {
                q: `När är elen billigast i ${area}?`,
                a: "Oftast på natten och mitt på dagen, och dyrast på morgonen och tidig kväll när många använder el samtidigt. Tabellen ovan visar exakt vilka timmar som är billigast i dag.",
              },
              {
                q: `Hur vet jag att jag bor i ${area}?`,
                a: `${area} omfattar ${text.region}. Elområdet står också på din elfaktura. Mer om gränserna finns i guiden om elområdena SE1–SE4.`,
              },
            ]}
          />
          <p>
            Läs också <Link href="/guider/elomraden-se1-se4">varför elpriset skiljer sig mellan elområdena</Link> och{" "}
            <Link href="/guider/flytta-elforbrukningen-till-billiga-timmar">
              hur du flyttar förbrukningen till billiga timmar
            </Link>
            .
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
