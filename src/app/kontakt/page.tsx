import ArticlePage from "@/components/ArticlePage";
import { CONTACT_EMAIL } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

const subtitle = "Frågor, tips på guider eller något som inte stämmer? Skriv till oss.";

export const metadata = pageMetadata("Kontakt", subtitle, "/kontakt");

export default function ContactPage() {
  return (
    <ArticlePage title="Kontakt" subtitle={subtitle} path="/kontakt">
      <p>
        Vi läser allt och svarar så snart vi kan. Vi kan tyvärr inte ge personlig rådgivning om just din elinstallation
        – för sådant behöver du en elinstallatör.
      </p>
      <div className="not-prose my-8 rounded-3xl border-2 border-ink bg-white p-6 sm:p-8">
        <p className="eyebrow">E-post</p>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-2 inline-block break-all text-2xl sm:text-3xl font-extrabold text-ink underline decoration-leaf decoration-2 underline-offset-4 hover:text-leaf"
        >
          {CONTACT_EMAIL}
        </a>
        <p className="mt-3 text-ink/70">
          Skriv gärna vilken sida det gäller om du har hittat något som inte stämmer.
        </p>
      </div>
    </ArticlePage>
  );
}
