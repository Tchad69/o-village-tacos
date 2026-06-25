import type { Metadata } from "next";
import Image from "next/image";
import { locations } from "@/lib/data";
import PlaceholderImage from "@/components/PlaceholderImage";
import OpenStatusBadge from "@/components/OpenStatusBadge";
import DeliveryBadges from "@/components/DeliveryBadges";

export const metadata: Metadata = {
  title: "Restaurants & horaires — O'Village",
  description: "Adresses, horaires et téléphones des restaurants O'Village.",
};

const locationImages: Record<string, string> = {
  villefranche: "/menu/store-hero.jpg",
  anse: "/menu/anse-hero.jpg",
  chazay: "/menu/chazay-hero.jpg",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Nos restaurants
        </h1>
        <p className="mt-3 text-ink/60">
          Horaires, adresse et téléphone de chaque restaurant O&apos;Village.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        {locations.map((loc) => (
          <div
            key={loc.slug}
            className="flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm"
          >
            <div className="relative">
              {locationImages[loc.slug] ? (
                <Image
                  src={locationImages[loc.slug]}
                  alt={loc.name}
                  width={400}
                  height={225}
                  className="aspect-[16/9] w-full object-cover"
                />
              ) : (
                <PlaceholderImage label={loc.city} className="aspect-[16/9] w-full rounded-none" />
              )}
              <OpenStatusBadge hours={loc.hours} compact className="absolute bottom-2 left-2" />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h2 className="text-xl font-bold">{loc.name}</h2>
              <p className="mt-1 text-sm text-ink/60">{loc.address}</p>
              <OpenStatusBadge hours={loc.hours} className="mt-2 self-start" />

              <a
                href={`tel:${loc.phone}`}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105 hover:bg-brand-dark"
              >
                📞 {loc.phoneDisplay}
              </a>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.mapsQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-4 py-2.5 text-sm font-semibold text-ink/70 hover:border-brand hover:text-brand"
              >
                📍 Itinéraire
              </a>

              <DeliveryBadges delivery={loc.delivery} className="mt-3 justify-center" />

              <div className="mt-6 border-t border-ink/10 pt-4">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-ink/50">
                  Horaires d&apos;ouverture
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {loc.hours.map((h) => (
                    <li key={h.day} className="flex items-baseline justify-between gap-3">
                      <span className="font-medium text-ink/80">{h.day}</span>
                      <span className="text-right text-ink/60">
                        {h.ranges.join(" / ")}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
