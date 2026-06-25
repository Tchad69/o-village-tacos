import type { Metadata } from "next";
import Image from "next/image";
import { menu, locations } from "@/lib/data";
import PlaceholderImage from "@/components/PlaceholderImage";
import DeliveryBadges from "@/components/DeliveryBadges";
import OpenStatusBadge from "@/components/OpenStatusBadge";
import TagBubble from "@/components/TagBubble";

export const metadata: Metadata = {
  title: "La carte — O'Village",
  description: "Tacos, burgers, croustis et desserts O'Village.",
};

export default function CartePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          La Carte
        </h1>
        <p className="mt-3 text-ink/60">
          Tous nos produits sont préparés frais dans nos trois restaurants.
        </p>
      </div>

      <div className="mt-12 space-y-16">
        {menu.map((cat) => (
          <section key={cat.slug} id={cat.slug} className="scroll-mt-24">
            <div className="mb-6 flex items-center gap-3">
              <h2 className="text-2xl font-extrabold tracking-tight">{cat.title}</h2>
              <span className="h-px flex-1 bg-ink/10" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {cat.items.map((item) => (
                <div
                  key={item.name}
                  className="flex gap-4 rounded-2xl border border-ink/10 bg-white p-4"
                >
                  <div className="relative h-20 w-20 shrink-0">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={80}
                        height={80}
                        className="h-20 w-20 rounded-xl object-cover"
                      />
                    ) : (
                      <PlaceholderImage label={item.tag ?? cat.title} className="h-20 w-20" />
                    )}
                    {item.vege && <TagBubble label="Végé" />}
                    {item.spicy && <TagBubble label="Spicy" />}
                  </div>
                  <div>
                    <h3 className="font-bold">{item.name}</h3>
                    {item.description && (
                      <p className="mt-1 text-sm text-ink/60">{item.description}</p>
                    )}
                    {item.price && (
                      <p className="mt-2 text-sm font-semibold text-brand">{item.price}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mt-16 rounded-2xl bg-ink px-6 py-10 text-center text-cream">
        <h2 className="text-2xl font-extrabold">Envie de commander ?</h2>
        <p className="mt-2 text-cream/60">
          Appelez le restaurant le plus proche de chez vous.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {locations.map((loc) => (
            <div
              key={loc.slug}
              className="flex flex-col items-center gap-3 rounded-2xl bg-white/5 p-5"
            >
              <div>
                <p className="font-semibold">{loc.city}</p>
                <OpenStatusBadge hours={loc.hours} compact className="mt-1" />
              </div>
              <a
                href={`tel:${loc.phone}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
              >
                📞 {loc.phoneDisplay}
              </a>
              <DeliveryBadges delivery={loc.delivery} className="justify-center" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
