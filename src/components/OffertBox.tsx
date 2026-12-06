import Link from "next/link";
import { LEADS, type LeadKey } from "@/lib/leads";

// Ruta med offertförmedling. Visas inte förrän en partnerlänk finns i src/lib/leads.ts.
export default function OffertBox({ kind }: { kind: LeadKey }) {
  const lead = LEADS[kind];
  if (!lead.url) return null;
  return (
    <aside className="not-prose my-10 rounded-3xl bg-forest p-6 sm:p-8 text-white">
      <p className="text-sm font-semibold text-volt">Offert</p>
      <p className="mt-2 text-xl sm:text-2xl font-extrabold leading-tight">{lead.label}</p>
      <p className="mt-3 text-white/80 max-w-2xl">{lead.text}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <a href={lead.url} target="_blank" rel="sponsored noopener" className="btn-volt">
          {lead.label} <span aria-hidden="true">→</span>
        </a>
        <p className="text-sm text-white/70 max-w-sm">
          {lead.partner ? `Tjänsten drivs av ${lead.partner}. ` : ""}Smartstyra kan få ersättning när du begär
          offert. Det påverkar inte jämförelsen.{" "}
          <Link href="/om#finansiering" className="underline hover:text-white">
            Läs mer
          </Link>
        </p>
      </div>
    </aside>
  );
}
