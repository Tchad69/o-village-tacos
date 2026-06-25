import Link from "next/link";
import Image from "next/image";
import { locations, menu } from "@/lib/data";
import DeliveryBadges from "@/components/DeliveryBadges";
import PlaceholderImage from "@/components/PlaceholderImage";
import OpenStatusBadge from "@/components/OpenStatusBadge";
import RibbonBadge from "@/components/RibbonBadge";

const locationImages: Record<string, string> = {
  villefranche: "/menu/store-hero.jpg",
  anse: "/menu/anse-hero.jpg",
  chazay: "/menu/chazay-hero.jpg",
};

const bestsellers = menu.flatMap((cat) =>
  cat.items.filter((item) => item.bestseller).map((item) => ({ ...item, category: cat.slug }))
);

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-cream">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(216,71,43,0.35),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <span className="inline-flex items-center rounded-full bg-brand/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-light">
              Tacos · Burgers · Croustis
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Le goût qui rassemble,
              <br /> près de chez vous.
            </h1>
            <p className="mt-4 max-w-md text-cream/70">
              Trois restaurants O&apos;Village dans la région : choisissez
              le vôtre, appelez pour commander ou faites-vous livrer.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/carte"
                className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition-transform hover:scale-105 hover:bg-brand-dark"
              >
                Voir la carte
              </Link>
              <a
                href="#restaurants"
                className="inline-flex items-center justify-center rounded-full border border-cream/30 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-cream/10"
              >
                Choisir mon restaurant
              </a>
            </div>
          </div>

          <Image
            src="/menu/limperial.jpg"
            alt="L'Impérial, burger signature O'Village"
            width={600}
            height={450}
            className="aspect-[4/3] w-full rounded-2xl object-cover"
            priority
          />
        </div>
      </section>

      {/* Best-sellers */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Nos best-sellers
          </h2>
          <p className="mt-2 text-ink/60">
            Les incontournables de la carte O&apos;Village.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {bestsellers.map((item) => (
            <Link
              key={item.name}
              href={`/carte#${item.category}`}
              className="group block overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-square w-full overflow-hidden">
                <RibbonBadge />
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={400}
                    height={400}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold group-hover:text-brand">{item.name}</h3>
                {item.description && (
                  <p className="mt-1 text-sm text-ink/60">{item.description}</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Restaurants / location picker */}
      <section id="restaurants" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Choisissez votre restaurant
          </h2>
          <p className="mt-2 text-ink/60">
            Appelez directement le restaurant le plus proche pour passer commande.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {locations.map((loc) => (
            <div
              key={loc.slug}
              className="flex flex-col rounded-2xl border border-ink/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative">
                {locationImages[loc.slug] ? (
                  <Image
                    src={locationImages[loc.slug]}
                    alt={loc.name}
                    width={400}
                    height={250}
                    className="aspect-[16/10] w-full rounded-2xl object-cover"
                  />
                ) : (
                  <PlaceholderImage label={loc.city} className="aspect-[16/10] w-full" />
                )}
                <OpenStatusBadge hours={loc.hours} compact className="absolute bottom-2 left-2" />
              </div>
              <h3 className="mt-4 text-lg font-bold">{loc.name}</h3>
              <p className="mt-1 text-sm text-ink/60">{loc.address}</p>

              <a
                href={`tel:${loc.phone}`}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105 hover:bg-brand-dark"
              >
                📞 {loc.phoneDisplay}
              </a>

              <DeliveryBadges delivery={loc.delivery} className="mt-3 justify-center" />

              <Link
                href="/contact"
                className="mt-3 text-center text-sm font-medium text-ink/50 hover:text-brand"
              >
                Voir horaires & accès →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Menu teaser */}
      <section className="bg-cream-deep/60 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Notre carte
            </h2>
            <Link href="/carte" className="text-sm font-semibold text-brand hover:text-brand-dark">
              Tout voir →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {menu.map((cat) => {
              const coverImage = cat.items.find((item) => item.image)?.image;
              return (
                <Link
                  key={cat.slug}
                  href={`/carte#${cat.slug}`}
                  className="group rounded-2xl border border-ink/10 bg-white p-5 transition-shadow hover:shadow-md"
                >
                  {coverImage ? (
                    <Image
                      src={coverImage}
                      alt={cat.title}
                      width={300}
                      height={300}
                      className="aspect-square w-full rounded-xl object-cover"
                    />
                  ) : (
                    <PlaceholderImage label={cat.title} className="aspect-square w-full" />
                  )}
                  <h3 className="mt-4 font-bold group-hover:text-brand">{cat.title}</h3>
                  <p className="mt-1 text-sm text-ink/50">
                    {cat.items.length} produits
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
