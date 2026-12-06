// Sammanfattning överst i jämförelseguider: vilket alternativ som passar vilket behov.
export default function QuickPicks({
  title = "Snabbsvar",
  note,
  picks,
}: {
  title?: string;
  note?: string;
  picks: { need: string; pick: string; why: string }[];
}) {
  return (
    <aside className="not-prose my-8 rounded-3xl border-2 border-ink bg-white p-6 sm:p-8">
      <p className="text-xl font-extrabold text-ink">{title}</p>
      <dl className="mt-4 divide-y divide-ink/10">
        {picks.map((p) => (
          <div key={p.need} className="grid gap-1 py-3 sm:grid-cols-[14rem_1fr] sm:gap-4">
            <dt className="text-sm font-semibold text-ink/60">{p.need}</dt>
            <dd className="text-ink">
              <span className="font-bold">{p.pick}</span> – {p.why}
            </dd>
          </div>
        ))}
      </dl>
      {note && <p className="mt-4 text-sm text-ink/60">{note}</p>}
    </aside>
  );
}
