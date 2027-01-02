import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import JsonLd from "./JsonLd";
import Logga from "./Logga";
import GuideCard from "./GuideCard";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { relatedGuides, type GuideMeta } from "@/lib/guides";
import { topicsForGuide } from "@/lib/topics";
import { planLink } from "@/lib/planlinks";

interface Props {
  title: string;
  subtitle: string;
  path: string;
  /** Sätts för guider: ger brödsmulor, lästid, fler guider att läsa och artikelmärkning för sökmotorer. */
  guide?: GuideMeta;
  /** Alt-text för sidans bild (sidans opengraph-image). Guider får en automatiskt. */
  imageAlt?: string;
  children: React.ReactNode;
}

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("sv-SE", { dateStyle: "long", timeZone: "Europe/Stockholm" });

// Martin, elektriker – skribent och faktagranskare. Samma @id används på /om och /om/martin.
const MARTIN = {
  "@type": "Person",
  "@id": `${SITE_URL}/om/martin#person`,
  name: "Martin",
  jobTitle: "Elektriker",
  url: `${SITE_URL}/om/martin`,
  image: `${SITE_URL}/martin.jpg`,
  worksFor: { "@id": `${SITE_URL}/#organization` },
};

const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/apple-icon`,
};

// Gemensam ram för guider och informationssidor.
export default function ArticlePage({ title, subtitle, path, guide, imageAlt, children }: Props) {
  const alt = imageAlt ?? (guide ? `Smartstyras guidebild: ${title}` : undefined);
  const plan = guide && planLink(guide.slug);
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 pt-8 sm:pt-14 pb-4">
        {guide && (
          <nav aria-label="Brödsmulor" className="text-sm text-ink/70 mb-6">
            <Link href="/" className="hover:text-ink">Start</Link>
            <span className="mx-2">/</span>
            <Link href="/guider" className="hover:text-ink">Guider</Link>
          </nav>
        )}
        {guide?.marken && (
          <div className="mb-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            {guide.marken.map((m) => (
              <Logga key={m} namn={m} hojd={32} />
            ))}
          </div>
        )}
        <h1 className="break-words text-4xl sm:text-5xl font-extrabold leading-[1.05] text-ink">{title}</h1>
        <p className="mt-5 text-lg sm:text-xl text-ink/70 leading-relaxed">{subtitle}</p>
        {guide && (
          <p className="mt-6 text-sm text-ink/70">
            Senast uppdaterad <time dateTime={guide.updated}>{formatDate(guide.updated)}</time> · {guide.minutes} min
            läsning
          </p>
        )}
        {guide?.reviewed && (
          <p className="mt-3 flex flex-wrap items-center gap-x-1 text-sm text-ink/70">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/martin-liten.jpg" alt="" width={24} height={24} className="mr-1.5 h-6 w-6 rounded-full" />
            Faktagranskad av{" "}
            <Link href="/om/martin" className="font-semibold text-leaf-dark hover:underline">
              Martin, elektriker
            </Link>{" "}
            <time dateTime={guide.reviewed}>{formatDate(guide.reviewed)}</time>
          </p>
        )}
        {guide && topicsForGuide(guide.slug).length > 0 && (
          <p className="mt-3 text-sm text-ink/70">
            Ämne:{" "}
            {topicsForGuide(guide.slug).map((t, i) => (
              <span key={t.slug}>
                {i > 0 && ", "}
                <Link href={`/amnen/${t.slug}`} className="font-semibold text-leaf-dark hover:underline">
                  {t.name}
                </Link>
              </span>
            ))}
          </p>
        )}
        {alt && (
          // Sidans delningsbild visas också överst på sidan, så att varje guide och test har en bild med alt-text.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`${path}/opengraph-image`}
            alt={alt}
            width={1200}
            height={630}
            className="mt-8 w-full h-auto rounded-3xl"
          />
        )}
      </div>
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-8">
        <article className="article">{children}</article>
        {plan && (
          <aside className="mt-12 rounded-3xl bg-forest p-6 text-white sm:p-8">
            <h2 className="text-2xl font-extrabold">{plan.title}</h2>
            <p className="mt-2 text-white/75">
              Svara på fem frågor om huset, så får du de viktigaste åtgärderna i ordning och vad de ungefär kan ge i kronor.
            </p>
            <Link href={plan.href} className="btn-volt mt-5">
              Gör en plan för ditt hus
            </Link>
          </aside>
        )}
      </main>
      {guide && (
        <>
          <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ink mb-6">Läs vidare</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedGuides(guide.slug).map((g) => (
                <GuideCard key={g.slug} guide={g} />
              ))}
            </div>
          </section>
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Article",
                  headline: title,
                  description: subtitle,
                  image: `${SITE_URL}${path}/opengraph-image`,
                  datePublished: guide.published,
                  dateModified: guide.updated,
                  inLanguage: "sv-SE",
                  mainEntityOfPage: guide.reviewed
                    ? {
                        "@type": "WebPage",
                        "@id": `${SITE_URL}${path}`,
                        lastReviewed: guide.reviewed,
                        reviewedBy: { "@id": `${SITE_URL}/om/martin#person` },
                      }
                    : `${SITE_URL}${path}`,
                  author: { "@id": `${SITE_URL}/om/martin#person` },
                  publisher: ORGANIZATION,
                },
                MARTIN,
                {
                  "@type": "BreadcrumbList",
                  itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Start", item: `${SITE_URL}/` },
                    { "@type": "ListItem", position: 2, name: "Guider", item: `${SITE_URL}/guider` },
                    { "@type": "ListItem", position: 3, name: title, item: `${SITE_URL}${path}` },
                  ],
                },
              ],
            }}
          />
        </>
      )}
      <Footer />
    </div>
  );
}
