import Image from "next/image";
import Link from "next/link";

const navigation = [
  { href: "/", label: "Accueil" },
  { href: "/api/health", label: "Statut" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 md:px-8">
        <Link className="flex items-center gap-3" href="/">
          <Image
            alt=""
            aria-hidden="true"
            className="rounded-md"
            height={36}
            src="/addictless-mark.svg"
            width={36}
          />
          <span className="text-base font-semibold text-ink-950">
            AddictLess
          </span>
        </Link>
        <nav aria-label="Navigation principale" className="flex items-center gap-1">
          {navigation.map((item) => (
            <Link
              className="rounded-md px-3 py-2 text-sm font-medium text-ink-700 transition hover:bg-mist hover:text-ink-950"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
