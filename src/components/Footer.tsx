import Link from "next/link";
import Logo from "./Logo";
import { amazonTag } from "@/lib/products";

const COLUMNS: [string, [string, string][]][] = [
  [
    "Ämnen",
    [
      ["/amnen/tibber", "Tibber"],
      ["/amnen/varme", "Värme och värmepumpar"],
      ["/amnen/elavtal-och-elnat", "Elavtal och elnät"],
      ["/amnen/smarta-hem", "Smarta hem"],
      ["/amnen/elbil-och-laddning", "Elbil och laddning"],
      ["/amnen/solceller-och-batteri", "Solceller och batteri"],
    ],
  ],
  [
    "Läs",
    [
      ["/guider", "Alla guider"],
      ["/elpris", "Elpriset i dag och i morgon"],
      ["/ditt-hus", "Elplan för ditt hus"],
      ["/elavtal", "Jämför elavtal med kvartspris"],
      ["/solceller-batteri-laddbox", "Jämför solceller, batteri och laddbox"],
      ["/flexmarknaden", "Flexmarknaden: jämför aggregatorer"],
      ["/lonar-sig-kvartspris", "Lönar sig kvartspris för dig?"],
      ["/produkter", "Produkter vi rekommenderar"],
      ["/tester", "Testat hemma"],
      ["/kalkylator", "Räkna på din besparing"],
    ],
  ],
  [
    "Smartstyra",
    [
      ["/om", "Om oss"],
      ["/kontakt", "Kontakt"],
      ["/integritet", "Integritetspolicy"],
    ],
  ],
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-sm leading-relaxed">
              Raka guider om hur du använder mindre el i villan – och använder den när den är billig.
            </p>
          </div>
          {COLUMNS.map(([heading, links]) => (
            <div key={heading}>
              <p className="text-white font-semibold mb-3">{heading}</p>
              <ul className="space-y-2">
                {links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="hover:text-white transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 text-sm text-white/50 leading-relaxed">
          © {new Date().getFullYear()} Smartstyra. Länkarna till butiker är affiliatelänkar – köper du något via dem kan
          vi få en liten ersättning, utan att det kostar dig något extra.
          {amazonTag && " Som Amazon-partner tjänar Smartstyra pengar på kvalificerande köp."} Länken till Tibber är en
          inbjudningslänk som ger både dig och oss en bonus.{" "}
          <Link href="/om#finansiering" className="underline hover:text-white">
            Så finansieras sajten
          </Link>
          .
          <span className="block mt-3">
            Kontakt:{" "}
            <a href="mailto:kontakt@smartstyra.se" className="underline hover:text-white">
              kontakt@smartstyra.se
            </a>
          </span>
          {/* Ägarverifiering för Tradedoubler. Raden kan tas bort när sajten är godkänd. */}
          <span className="block mt-1">Tradedoubler-verifiering: 3512840</span>
        </div>
      </div>
    </footer>
  );
}
