import Link from "next/link";
import Image from "next/image";
import { locations } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-ink/10 bg-ink text-cream/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <span className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-white">
            <Image src="/logo.webp" alt="O'Village" width={32} height={32} className="h-8 w-8 rounded-full object-contain" />
            O&apos;Village
          </span>
          <p className="mt-3 max-w-xs text-sm text-cream/60">
            Tacos, burgers, tex-mex et desserts faits maison. Trois restaurants
            près de chez vous, à commander par téléphone ou en livraison.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Nos restaurants</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {locations.map((loc) => (
              <li key={loc.slug}>
                <a href={`tel:${loc.phone}`} className="hover:text-brand-light">
                  {loc.name} — {loc.phoneDisplay}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Navigation</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/carte" className="hover:text-brand-light">La carte</Link></li>
            <li><Link href="/contact" className="hover:text-brand-light">Horaires & accès</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-cream/40 sm:px-6">
        {`© ${new Date().getFullYear()} O'Village. Tous droits réservés.`}
      </div>
    </footer>
  );
}
