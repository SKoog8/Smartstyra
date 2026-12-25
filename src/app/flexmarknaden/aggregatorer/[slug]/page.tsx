import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import { FlexBreadcrumb, FlexNav, datum } from "@/components/flex/FlexNav";
import { pageMetadata } from "@/lib/metadata";
import {
  JA_NAMN,
  LEVERANTORER,
  LEV_KOMP,
  SAKNAS,
  STATUS_KLASS,
  STATUS_NAMN,
  TYP_NAMN,
  lank,
  leverantor,
  lokalaMarknaderFor,
  posterFor,
  val,
  type Status,
} from "@/lib/flex";

export const dynamicParams = false;
export function generateStaticParams() {
  return LEVERANTORER.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const l = leverantor((await params).slug);
  if (!l) return {};
  const desc = l.kortText.length > 158 ? `${l.kortText.slice(0, l.kortText.lastIndexOf(" ", 155))} …` : l.kortText;
  return pageMetadata(`${l.namn}: avgifter, kompatibilitet och villkor`, desc, `/flexmarknaden/aggregatorer/${l.slug}`);
}

const SLAG: Record<string, string> = {
  kundersattning: "Publicerad ersättningsnivå",
  kundsnitt: "Snitt för leverantörens kunder",
  exempel: "Exempelberäkning",
  uppskattning: "Leverantörens uppskattning",
};

const FUNKTIONER = [
  ["arbitrage", "Elprisarbitrage"],
  ["effekttopp", "Effekttoppskapning"],
  ["solel", "Lagra egen solel"],
  ["lokalFlex", "Lokal flexibilitet"],
  ["egenStyrning", "Styra batteriet själv"],
] as const;

export default async function LeverantorPage({ params }: { params: Promise<{ slug: string }> }) {
  const l = leverantor((await params).slug);
  if (!l) notFound();
  const extern = lank(l);
  const poster = posterFor(l.slug);
  const komp = LEV_KOMP[l.slug];
  const lokala = lokalaMarknaderFor(l);
  const andra = LEVERANTORER.filter((x) => x.slug !== l.slug && x.enheter.batteri === l.enheter.batteri).slice(0, 3);
  const grupper = (["bekraftad", "villkor", "ej"] as Status[]).map((s) => ({ s, rader: poster.filter((p) => p.status === s) }));

  const fakta: [string, string][] = [
    ["Typ av aktör", TYP_NAMN[l.typ] ?? l.typ],
    ["Tjänst", l.tjanst],
    ["Krav på elavtal", l.elavtal.krav],
    ["Ersättningsmodell", `${l.ersattning.modell === "fast" ? "Fast per kW." : "Rörlig."} ${l.ersattning.text}`],
    ["Månadsavgift", val(l.avgifter.manad)],
    ["Provision", val(l.avgifter.provision)],
    ["Startkostnad", val(l.avgifter.start)],
    ["Hårdvara", val(l.avgifter.hardvara)],
    ["Bindningstid", val(l.bindningstid)],
    ["Uppsägningstid", val(l.uppsagningstid)],
    ["Elområden", l.elomraden ? l.elomraden.join(", ") : SAKNAS],
    ["Stödtjänster", l.stodtjanster ? l.stodtjanster.join(", ") : "Ej offentliggjort per tjänst"],
    ["Laddboxar och bilar", val(l.laddboxar ?? (l.enheter.elbil === "ja" ? null : "Ingår inte"))],
    ["Värmepump", JA_NAMN[l.enheter.varmepump] ?? l.enheter.varmepump],
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <FlexBreadcrumb
        steg={[
          { name: "Leverantörer", path: "/flexmarknaden/aggregatorer" },
          { name: l.namn, path: `/flexmarknaden/aggregatorer/${l.slug}` },
        ]}
      />
      <PageIntro eyebrow={TYP_NAMN[l.typ] ?? "Flexmarknaden"} title={l.namn}>
        {l.kortText}
      </PageIntro>
      <FlexNav aktiv="/flexmarknaden/aggregatorer" />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <div className="article max-w-3xl">
          <p className="text-sm text-ink/60">
            Kontrollerad senast {datum(l.verifierad)} på leverantörens egna sidor.{" "}
            <a href={extern.url} target="_blank" rel={extern.annons ? "sponsored noopener" : "noopener"}>
              Till {l.namn}
            </a>
            {extern.annons && ` (${extern.markning})`}
          </p>

          <h2>Villkor och avgifter</h2>
          <div className="table-wrap">
            <table>
              <tbody>
                {fakta.map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row" className="w-44">
                      {k}
                    </th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>Vad tjänsten gör med batteriet</h2>
          <ul>
            {FUNKTIONER.map(([k, namn]) => {
              const f = l.funktioner[k];
              return (
                <li key={k}>
                  <strong>{namn}:</strong> {JA_NAMN[f.varde] ?? f.varde}
                  {f.text ? `. ${f.text}` : ""}
                </li>
              );
            })}
          </ul>

          <h2>Kompatibilitet</h2>
          {komp && <p>{komp.notis}</p>}
          {grupper.map(
            ({ s, rader }) =>
              rader.length > 0 && (
                <div key={s}>
                  <p className="!mb-2">
                    <span className={`inline-block rounded-lg px-2 py-1 text-sm font-semibold ${STATUS_KLASS[s]}`}>{STATUS_NAMN[s]}</span>
                  </p>
                  <ul>
                    {rader.map((r) => (
                      <li key={r.marke + r.modell}>
                        {r.markeSlug && ["huawei", "sungrow", "saj"].includes(r.markeSlug) ? (
                          <Link href={`/flexmarknaden/kompatibilitet/${r.markeSlug}`}>{r.marke}</Link>
                        ) : (
                          r.marke
                        )}{" "}
                        {r.modell}
                        {r.text && ` – ${r.text}`}
                      </li>
                    ))}
                  </ul>
                </div>
              )
          )}
          {poster.length === 0 && <p>Ingen kompatibilitetslista som vi har kunnat kontrollera. Status: Ej verifierad.</p>}
          {komp?.komplettLista && (
            <p>Modeller som inte står med i leverantörens lista visas som &quot;Ej kompatibel&quot; i vår kompatibilitetskoll.</p>
          )}
          <p>
            Kontrollera ditt eget system i <Link href="/flexmarknaden/kompatibilitet">kompatibilitetskollen</Link>
            {komp && (
              <>
                , eller i <a href={komp.kalla}>leverantörens egen lista</a>
              </>
            )}
            .
          </p>

          <h2>Publicerad ersättning</h2>
          {l.historik.length ? (
            <>
              <ul>
                {l.historik.map((h) => (
                  <li key={h.period + h.belopp}>
                    <strong>
                      {h.belopp}, {h.period}
                    </strong>{" "}
                    ({SLAG[h.slag] ?? h.slag}). {h.text} <a href={h.kalla}>Källa</a>
                  </li>
                ))}
              </ul>
              <p>
                Siffrorna är leverantörens egna och går inte att jämföra rakt av med andra leverantörer eller med Svenska kraftnäts
                marknadspriser i <Link href="/flexmarknaden/prishistorik">prishistoriken</Link>.
              </p>
            </>
          ) : (
            <p>
              Ej offentliggjort. Vi har inte hittat några publicerade utbetalningar eller exempel från {l.namn}. Räkna själv i{" "}
              <Link href="/flexmarknaden/kalkylator">kalkylatorn</Link>.
            </p>
          )}

          {lokala.length > 0 && (
            <>
              <h2>Lokala flexmarknader</h2>
              <p>
                {l.namn.split(" ")[0]} är kvalificerad på {lokala.map((m) => m.namn).join(" och ")} enligt elnätsbolaget. Se{" "}
                <Link href="/flexmarknaden/lokala-flexmarknader">lokala flexmarknader</Link>.
              </p>
            </>
          )}

          <h2>Begränsningar</h2>
          <ul>
            {l.begransningar.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>

          <h2>Jämför med</h2>
          <ul>
            {andra.map((x) => (
              <li key={x.slug}>
                <Link href={`/flexmarknaden/jamfor?val=${l.slug},${x.slug}`}>
                  {l.namn} och {x.namn}
                </Link>
              </li>
            ))}
            {(l.slug === "checkwatt" || l.slug === "flower") && (
              <li>
                <Link href="/flexmarknaden/checkwatt-vs-flower">CheckWatt eller Flower – skillnaderna förklarade</Link>
              </li>
            )}
          </ul>

          <h2>Källor</h2>
          <ul>
            {l.kallor.map((k) => (
              <li key={k.url}>
                <a href={k.url}>{k.titel}</a>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
}
