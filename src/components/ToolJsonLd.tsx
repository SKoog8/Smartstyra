import JsonLd from "@/components/JsonLd";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// Strukturerad data för sajtens verktyg: en gratis webbapp utan inloggning, och var den ligger på sajten.
export default function ToolJsonLd({ name, description, path }: { name: string; description: string; path: string }) {
  const url = `${SITE_URL}${path}`;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebApplication",
            "@id": `${url}#app`,
            name,
            description,
            url,
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Alla (körs i webbläsaren)",
            inLanguage: "sv-SE",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "SEK" },
            publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Start", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name, item: url },
            ],
          },
        ],
      }}
    />
  );
}
