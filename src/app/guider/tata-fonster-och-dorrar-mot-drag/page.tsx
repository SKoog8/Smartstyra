import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("tata-fonster-och-dorrar-mot-drag");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>Drar det kallt från fönster och dörrar läcker värmen ut – och du vrider upp värmen för att kompensera.</strong>{" "}
        Enligt Energimyndigheten kan upp till en tredjedel av värmen försvinna genom fönstren i en villa med äldre
        tvåglasfönster. Det enklaste du kan göra är att se över tätningslisterna. Det tar en eftermiddag och kostar lite.
      </p>

      <h2>Hitta draget</h2>
      <ul>
        <li>
          <strong>Känn med handen</strong> längs karm och båge en blåsig dag.
        </li>
        <li>
          <strong>Använd ett papper:</strong> stäng fönstret eller dörren över ett papper. Går det lätt att dra ut tätar
          listen dåligt där.
        </li>
        <li>
          <strong>Titta på listerna:</strong> är de platta, spruckna eller har lossnat är det dags att byta.
        </li>
        <li>
          <strong>Kallt om fötterna?</strong> Energimyndigheten påpekar att dåligt isolerade fönster kan ge kallras, som
          känns som golvdrag. Det är inte alltid en otät list – det kan vara glaset självt.
        </li>
      </ul>

      <h2>Enkla åtgärder du gör själv</h2>
      <ol>
        <li>
          <strong>Byt tätningslister</strong> på fönster och dörrar som är slitna. Energimyndigheten nämner det som den
          enklaste åtgärden. Ta med en bit av den gamla listen till järnhandeln så du får rätt profil.
        </li>
        <li>
          <strong>Dra för gardinerna och fäll ner persiennerna</strong> på natten, så att värmen stannar inne.
        </li>
        <li>
          <strong>Häng ett draperi</strong> för ytterdörren om det drar.
        </li>
        <li>
          <strong>Tröskel och brevinkast:</strong> en tröskeltätning och en borste i brevinkastet tar bort en del av
          draget i hallen.
        </li>
      </ol>
      <Callout title="Täta inte bort ventilationen" tone="clay">
        <p>
          Energimyndigheten påpekar att du ska se till att ventilationen fungerar även efter att du tätat om huset har
          självdragsventilation. Täta inte igen ventilationsdon eller spaltventiler i fönstren – de är där för att släppa in
          frisk luft. Fukt och dålig luft blir dyrare än draget. Funderar du på att byta ventilation kan du läsa om{" "}
          <Link href="/guider/ftx-ventilation-villa">FTX-ventilation i villa</Link>.
        </p>
      </Callout>

      <h2>Större åtgärder: komplettera eller byt fönster</h2>
      <p>
        Fönstrets U-värde anger hur bra det isolerar – ju lägre, desto bättre. Enligt Energimyndigheten har tvåglasfönster
        ett U-värde runt 3,0, vanliga treglasfönster runt 2,0 och energieffektiva fönster 1,0 eller lägre.
      </p>
      <ul>
        <li>
          <strong>Är karm och båge i gott skick</strong> råder Energimyndigheten dig att behålla fönstret och komplettera med
          ett extra energiglas på insidan, eller byta innerfönstret mot energiglas. Då kan förlusterna halveras.
        </li>
        <li>
          <strong>Är fönstren i dåligt skick</strong> är det ofta lönsamt att byta dem. Kontrollera om det krävs bygglov,
          och anlita en fönsterinstallatör – monteringen avgör resultatet.
        </li>
      </ul>
      <p>
        Efter att du tätat eller bytt fönster blir huset varmare med samma värme. Sänk då värmen eller värmekurvan en aning
        så att du faktiskt sparar.{" "}
        <Link href="/guider/stall-in-varmekurvan-nibe">Ställ in värmekurvan</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/minska-behovet-av-varme-och-varmvatten/fonster-dorrar/">
            Husguiden – Fönster och dörrar
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur mycket värme försvinner genom fönstren?",
            a: "Enligt Energimyndigheten upp till en tredjedel av husets värme i en villa med äldre tvåglasfönster.",
          },
          {
            q: "Vad är det enklaste sättet att stoppa drag från fönster?",
            a: "Byt slitna tätningslister. Dra också för gardinerna och fäll ner persiennerna på natten.",
          },
          {
            q: "Lönar det sig att byta fönster?",
            a: "Om fönstren är i dåligt skick och har högt U-värde är det ofta lönsamt, enligt Energimyndigheten. Är karm och båge i gott skick kan ett extra energiglas på insidan halvera förlusterna.",
          },
        ]}
      />
    </ArticlePage>
  );
}
