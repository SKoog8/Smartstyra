import Link from "next/link";
import { REFERRALS } from "@/lib/referrals";

// Ruta i guider om elpris och elräkning: leder till elavtalsjämförelsen och visar Tibbers inbjudan.
export default function ElavtalBox() {
  const { url, bonus } = REFERRALS.tibber;
  return (
    <aside className="not-prose my-10 rounded-3xl bg-forest p-6 sm:p-8 text-white">
      <p className="text-sm font-semibold text-volt">Elavtalet</p>
      <p className="mt-2 text-xl sm:text-2xl font-extrabold leading-tight">
        Betalar du mer än du behöver för elavtalet?
      </p>
      <p className="mt-3 text-white/80 max-w-2xl">
        Elpriset från elbörsen är detsamma hos alla elbolag. Det som skiljer är månadsavgiften och påslaget. Räkna fram
        vad elbolagen kostar per år med din förbrukning.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Link href="/elavtal" className="btn-volt">
          Jämför elbolagen <span aria-hidden="true">→</span>
        </Link>
        <a href={url} target="_blank" rel="sponsored noopener" className="font-semibold underline hover:text-volt">
          Eller teckna Tibber via vår inbjudan
        </a>
      </div>
      <p className="mt-4 text-sm text-white/70 max-w-2xl">
        Via inbjudan får du {bonus}. Smartstyra får samma bonus, och det påverkar inte jämförelsen.{" "}
        <Link href="/om#finansiering" className="underline hover:text-white">
          Läs mer
        </Link>
      </p>
    </aside>
  );
}
