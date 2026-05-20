import Image from "next/image";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";

const navigation = [
  { href: "#fonctionnalites", label: "Fonctionnalites" },
  { href: "#comment-ca-marche", label: "Methode" },
  { href: "#communaute", label: "Communaute" },
  { href: "#professionnels", label: "Pros" },
  { href: "#abonnements", label: "Abonnements" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/70 bg-white/86 backdrop-blur-xl">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl flex-col gap-3 px-6 py-3 md:flex-row md:items-center md:justify-between md:px-8">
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
        <nav
          aria-label="Navigation principale"
          className="flex max-w-full flex-wrap items-center gap-1"
        >
          {navigation.map((item) => (
            <Link
              className="whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-ink-700 transition hover:bg-mist hover:text-ink-950"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
          <Link
            className="whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-ink-700 transition hover:bg-mist hover:text-ink-950 md:hidden"
            href="/login"
          >
            Connexion
          </Link>
          <Link
            className="whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-ink-700 transition hover:bg-mist hover:text-ink-950 md:hidden"
            href="/register"
          >
            Inscription
          </Link>
          <Link
            className={buttonStyles({
              className: "ml-1 hidden md:inline-flex",
              size: "sm",
              variant: "secondary",
            })}
            href="/login"
          >
            Connexion
          </Link>
          <Link
            className={buttonStyles({
              className: "ml-1 hidden md:inline-flex",
              size: "sm",
              variant: "primary",
            })}
            href="/register"
          >
            Inscription
          </Link>
        </nav>
      </div>
    </header>
  );
}
