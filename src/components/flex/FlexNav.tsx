import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

export const FLEX_SIDOR: [string, string][] = [
  ["/flexmarknaden", "Hitta tjänst"],
  ["/flexmarknaden/jamfor", "Jämför sida vid sida"],
  ["/flexmarknaden/aggregatorer", "Leverantörer"],
  ["/flexmarknaden/kompatibilitet", "Kompatibilitet"],
  ["/flexmarknaden/kalkylator", "Kalkylator"],
  ["/flexmarknaden/prishistorik", "Prishistorik"],
  ["/flexmarknaden/lokala-flexmarknader", "Lokala flexmarknader"],
];

// Undermeny för flexmarknaden. Aktuell sida markeras.
export function FlexNav({ aktiv }: { aktiv: string }) {
  return (
    <nav aria-label="Flexmarknaden" className="max-w-6xl mx-auto w-full px-4 sm:px-6 -mt-4 mb-8">
      <ul className="flex flex-wrap gap-2">
        {FLEX_SIDOR.map(([href, namn]) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={href === aktiv ? "page" : undefined}
              className={`inline-block rounded-full border-2 border-ink px-4 py-1.5 text-sm font-semibold transition-colors ${
                href === aktiv ? "bg-ink text-sand" : "bg-white text-ink hover:bg-mint"
              }`}
            >
              {namn}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// Synliga brödsmulor och BreadcrumbList för sidor under /flexmarknaden.
export function FlexBreadcrumb({ steg, utanJsonLd = false }: { steg: { name: string; path: string }[]; utanJsonLd?: boolean }) {
  const alla = [{ name: "Flexmarknaden", path: "/flexmarknaden" }, ...steg];
  return (
    <>
      <p className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-6 -mb-4 text-sm text-ink/60">
        {alla.map((s, i) => (
          <span key={s.path}>
            {i > 0 && <span aria-hidden="true"> / </span>}
            {i < alla.length - 1 ? (
              <Link href={s.path} className="underline underline-offset-[3px]">
                {s.name}
              </Link>
            ) : (
              s.name
            )}
          </span>
        ))}
      </p>
      {!utanJsonLd && (
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Start", item: `${SITE_URL}/` },
            ...alla.map((s, i) => ({ "@type": "ListItem", position: i + 2, name: s.name, item: `${SITE_URL}${s.path}` })),
          ],
        }}
      />
      )}
    </>
  );
}

export const datum = (d: string) => new Date(d).toLocaleDateString("sv-SE", { dateStyle: "long", timeZone: "Europe/Stockholm" });
