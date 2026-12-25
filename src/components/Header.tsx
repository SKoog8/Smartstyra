import Link from "next/link";
import Logo from "./Logo";

const NAV = [
  ["/guider", "Guider"],
  ["/elpris", "Elpris"],
  ["/ditt-hus", "Ditt hus"],
  ["/produkter", "Produkter"],
  ["/tester", "Tester"],
  ["/elavtal", "Elavtal"],
  ["/solceller-batteri-laddbox", "Solceller, batteri och laddbox"],
  ["/flexmarknaden", "Flexmarknaden"],
  ["/lonar-sig-kvartspris", "Räkna kvartspris"],
  ["/om", "Om oss"],
];

export default function Header() {
  return (
    <header className="bg-sand">
      {/* På mobil och surfplatta får menyn inte plats bredvid loggan, så den läggs på en egen rad under. */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 gap-3 flex flex-col lg:flex-row lg:items-center lg:justify-between lg:h-20 lg:py-0 border-b-2 border-ink">
        <Link href="/" aria-label="Smartstyra – till startsidan" className="self-start lg:self-auto">
          <Logo />
        </Link>
        <nav className="flex flex-wrap items-center gap-x-5 lg:gap-x-4 xl:gap-x-6 gap-y-2 text-[0.95rem] font-medium">
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} className="font-semibold text-ink/80 hover:text-leaf transition-colors">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
