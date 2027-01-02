import Logga from "@/components/Logga";

// Rubrik överst på översiktssidor som /guider och /produkter.
export default function PageIntro({ eyebrow, title, logga, children }: { eyebrow?: string; title: string; logga?: string; children?: React.ReactNode }) {
  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-8 sm:pt-14 pb-10">
      {logga && (
        <div className="mb-5">
          <Logga namn={logga} hojd={36} />
        </div>
      )}
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h1 className="text-4xl sm:text-6xl font-extrabold leading-[1.02] text-ink max-w-3xl">{title}</h1>
      {children && <div className="mt-5 text-lg sm:text-xl text-ink/70 leading-relaxed max-w-2xl">{children}</div>}
    </div>
  );
}
