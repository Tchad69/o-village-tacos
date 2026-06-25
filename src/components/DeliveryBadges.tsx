import { deliveryBrands, type DeliveryLinks } from "@/lib/data";
import UberEatsIcon from "@/components/icons/UberEatsIcon";
import DeliverooIcon from "@/components/icons/DeliverooIcon";

const icons = {
  uberEats: UberEatsIcon,
  deliveroo: DeliverooIcon,
};

export default function DeliveryBadges({
  delivery,
  className = "",
}: {
  delivery: DeliveryLinks;
  className?: string;
}) {
  const entries = (Object.keys(deliveryBrands) as (keyof typeof deliveryBrands)[]).filter(
    (key) => delivery[key]
  );

  if (entries.length === 0) return null;

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {entries.map((key) => {
        const brand = deliveryBrands[key];
        const Icon = icons[key];
        return (
          <a
            key={key}
            href={delivery[key]}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-105"
            style={{ backgroundColor: brand.color }}
          >
            <Icon className="h-4 w-4" />
            {brand.name}
          </a>
        );
      })}
    </div>
  );
}
