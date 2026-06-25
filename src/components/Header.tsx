import Link from "next/link";
import Image from "next/image";

const nav = [
  { href: "/", label: "Accueil" },
  { href: "/carte", label: "La carte" },
  { href: "/contact", label: "Restaurants & horaires" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.webp" alt="O'Village" width={36} height={36} className="h-9 w-9 rounded-full object-contain" priority />
          <span className="text-lg font-extrabold tracking-tight">
            O&apos;Village
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-ink/70 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition-colors hover:text-brand">
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/#restaurants"
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-brand px-3 py-2 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-105 hover:bg-brand-dark sm:px-4"
        >
          📞 <span className="hidden sm:inline">Appeler pour commander</span>
          <span className="sm:hidden">Commander</span>
        </Link>
      </div>

      <nav className="flex items-center justify-center border-t border-ink/5 text-xs font-medium text-ink/60 md:hidden">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex min-h-11 flex-1 items-center justify-center px-2 py-3 text-center hover:text-brand active:bg-ink/5"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
