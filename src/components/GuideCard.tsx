import Link from "next/link";
import { TONE, type GuideMeta } from "@/lib/guides";
import Logga from "./Logga";
import GuideArt from "./GuideArt";

export default function GuideCard({ guide }: { guide: GuideMeta }) {
  return (
    <Link
      href={`/guider/${guide.slug}`}
      className={`${TONE[guide.tone]} group flex flex-col rounded-3xl border-2 border-ink p-6 sm:p-7 min-h-[16rem] transition-transform hover:-translate-y-1`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="eyebrow">{guide.theme}</span>
          {guide.marken && (
            <div className="mt-4 mb-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              {guide.marken.map((m) => (
                <Logga key={m} namn={m} hojd={20} />
              ))}
            </div>
          )}
        </div>
        <GuideArt
          art={guide.art ?? "hus"}
          size={96}
          className="-mt-2 -mr-2 shrink-0 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105"
        />
      </div>
      <h3 className="mt-1 text-2xl font-extrabold leading-tight text-ink">{guide.title}</h3>
      <p className="mt-3 text-ink/70 leading-relaxed line-clamp-3">{guide.description}</p>
      <span className="mt-auto pt-5 text-sm font-semibold text-ink">
        Läs guiden <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
        <span className="ml-3 font-normal text-ink/70">{guide.minutes} min</span>
      </span>
    </Link>
  );
}
