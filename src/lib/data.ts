export type Hours = { day: string; ranges: string[] }[];

export type DeliveryLinks = {
  uberEats?: string;
  deliveroo?: string;
};

export type Location = {
  slug: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  phoneDisplay: string;
  mapsQuery: string;
  hours: Hours;
  delivery: DeliveryLinks;
};

export const locations: Location[] = [
  {
    slug: "villefranche",
    name: "O'Village Villefranche-sur-Saône",
    city: "Villefranche-sur-Saône",
    address: "Villefranche-sur-Saône (69)",
    phone: "+33451681130",
    phoneDisplay: "04 51 68 11 30",
    mapsQuery: "O'Village Villefranche-sur-Saône",
    delivery: {
      uberEats:
        "https://www.ubereats.com/fr/store/ovillage-villefranche/PTah9LsxQFqgv4cRXo2BNg?srsltid=AfmBOoqOph5BlApo8Pgo7V2onu4xsV5ipBe7bnjVB06H6aBTNlPD5irw",
      deliveroo:
        "https://deliveroo.fr/fr/menu/lyon/villefranche-sur-saone-centre/ovillage-villefranche",
    },
    hours: [
      { day: "Lundi", ranges: ["11:30–14:30", "18:00–22:30"] },
      { day: "Mardi", ranges: ["11:30–14:30", "18:00–22:30"] },
      { day: "Mercredi", ranges: ["11:30–14:30", "18:00–22:30"] },
      { day: "Jeudi", ranges: ["11:30–14:30", "18:00–22:30"] },
      { day: "Vendredi", ranges: ["18:00–22:30"] },
      { day: "Samedi", ranges: ["11:30–14:30", "18:00–22:30"] },
      { day: "Dimanche", ranges: ["11:30–14:30", "18:00–22:30"] },
    ],
  },
  {
    slug: "anse",
    name: "O'Village Anse",
    city: "Anse",
    address: "Anse (69)",
    phone: "+33983892800",
    phoneDisplay: "09 83 89 28 00",
    mapsQuery: "O'Village Anse",
    delivery: {
      uberEats:
        "https://www.ubereats.com/fr/store/ovillage-anse/uezjp7JDTq6Gw8ynWgLj7g",
    },
    hours: [
      { day: "Lundi", ranges: ["11:30–14:30", "18:00–22:30"] },
      { day: "Mardi", ranges: ["11:30–14:30", "18:00–22:30"] },
      { day: "Mercredi", ranges: ["11:30–14:30", "18:00–22:30"] },
      { day: "Jeudi", ranges: ["11:30–14:30", "18:00–22:30"] },
      { day: "Vendredi", ranges: ["18:00–22:30"] },
      { day: "Samedi", ranges: ["11:30–14:30", "18:00–22:30"] },
      { day: "Dimanche", ranges: ["11:30–14:30", "18:00–22:30"] },
    ],
  },
  {
    slug: "chazay",
    name: "O'Village Chazay",
    city: "Chazay-d'Azergues",
    address: "Chazay-d'Azergues (69)",
    phone: "+330979259649",
    phoneDisplay: "09 79 25 96 49",
    mapsQuery: "O'Village Chazay-d'Azergues",
    delivery: {
      uberEats:
        "https://www.ubereats.com/fr/store/ovillage-chazay/O1Mx2TtDUG2jpdBQlx2cYA",
    },
    hours: [
      { day: "Lundi", ranges: ["11:00–14:30", "18:00–22:30"] },
      { day: "Mardi", ranges: ["11:00–14:30", "18:00–22:30"] },
      { day: "Mercredi", ranges: ["11:00–14:30", "18:00–22:30"] },
      { day: "Jeudi", ranges: ["11:00–14:30", "18:00–22:30"] },
      { day: "Vendredi", ranges: ["18:00–22:30"] },
      { day: "Samedi", ranges: ["11:00–22:30"] },
      { day: "Dimanche", ranges: ["11:00–22:30"] },
    ],
  },
];

export type MenuItem = {
  name: string;
  description?: string;
  price?: string;
  tag?: string;
  image?: string;
  bestseller?: boolean;
  spicy?: boolean;
  vege?: boolean;
};

export type MenuCategory = {
  slug: string;
  title: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    slug: "tacos",
    title: "Tacos",
    items: [
      { name: "Tacos M à ton goût", description: "Viande(s) au choix, frites, sauce au choix", tag: "1 viande", image: "/menu/tacos-m.jpg", bestseller: true },
      { name: "Tacos XL à ton goût", description: "2 viandes au choix, frites, sauce au choix", tag: "2 viandes" },
      { name: "Tacos XXL", description: "3 viandes au choix, frites, fromage fondu, sauce au choix", tag: "3 viandes" },
      { name: "Tacos Veggie", description: "Galette végétale, frites, crudités, sauce au choix", tag: "Végé", vege: true },
    ],
  },
  {
    slug: "burgers",
    title: "Burgers & Sandwichs",
    items: [
      { name: "Le Savoyard", description: "Steak, reblochon, pommes de terre, oignons confits", image: "/menu/le-savoyard.jpg" },
      { name: "Le Boursin", description: "Steak, Boursin, salade, tomate, oignons", image: "/menu/le-boursin.jpg" },
      { name: "L'Impérial", description: "Double steak, cheddar, bacon, sauce signature", image: "/menu/limperial.jpg", bestseller: true },
      { name: "Chicken Burger", description: "Poulet pané, salade, tomate, sauce fromagère", image: "/menu/chicken-burger.jpg" },
      { name: "Fish Burger", description: "Poisson pané, salade, sauce tartare", image: "/menu/fish-burger.jpg" },
      { name: "Bacon Burger", description: "Steak, bacon, cheddar, sauce burger", image: "/menu/bacon-burger.jpg" },
      { name: "Double Cheeseburger", description: "Double steak, double cheddar, sauce burger", image: "/menu/double-cheeseburger.jpg" },
      { name: "Triple Cheeseburger", description: "Triple steak, triple cheddar, sauce burger", image: "/menu/triple-cheeseburger.jpg" },
    ],
  },
  {
    slug: "croustis",
    title: "Croustis",
    items: [
      { name: "Riz Crousty", description: "Riz, poulet croustillant, sauce au choix", image: "/menu/riz-crousty.jpg", bestseller: true },
      { name: "Riz Blanc", description: "Riz nature, en accompagnement", image: "/menu/riz-blanc.jpg", vege: true },
      { name: "Camembert Pané", description: "Camembert pané doré, sauce confiture d'oignons", image: "/menu/camembert-pane.jpg", vege: true },
      { name: "Chili Cheese", description: "Bouchées panées fondantes au chili cheese", image: "/menu/chili-cheese.jpg", spicy: true },
      { name: "Nuggets", description: "Nuggets de poulet, sauce au choix" },
    ],
  },
  {
    slug: "menus",
    title: "Menus",
    items: [
      { name: "Menu Burger Duo", description: "2 burgers, 2 frites, 2 boissons", image: "/menu/menu-burger-duo.jpg" },
      { name: "Menu Burger Duo +", description: "2 burgers premium, 2 frites, 2 boissons", image: "/menu/menu-burger-duo-plus.jpg" },
      { name: "Menu Family", description: "Pour toute la famille : viandes, accompagnements, boissons", image: "/menu/menu-family.jpg" },
      { name: "Menu Family Party", description: "Le grand format pour les repas entre amis", image: "/menu/menu-family-party.jpg" },
    ],
  },
  {
    slug: "desserts",
    title: "Desserts & Boissons",
    items: [
      { name: "Tarte au Daim", description: "Part de tarte au Daim, fait maison" },
      { name: "Tiramisu", description: "Tiramisu fait maison" },
      { name: "Boisson 33cl", description: "Sélection de boissons fraîches" },
    ],
  },
];

export const deliveryBrands = {
  uberEats: { name: "Uber Eats", color: "#06C167" },
  deliveroo: { name: "Deliveroo", color: "#00CCBC" },
} as const;

const DAY_ORDER = [
  "Dimanche",
  "Lundi",
  "Mardi",
  "Mercredi",
  "Jeudi",
  "Vendredi",
  "Samedi",
];

function parseRange(range: string, now: Date): [Date, Date] {
  const [start, end] = range.split("–");
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  const startDate = new Date(now);
  startDate.setHours(sh, sm, 0, 0);
  const endDate = new Date(now);
  endDate.setHours(eh, em, 0, 0);
  return [startDate, endDate];
}

export function getOpenStatus(hours: Hours, now: Date = new Date()) {
  const todayName = DAY_ORDER[now.getDay()];
  const today = hours.find((h) => h.day === todayName);

  if (today) {
    for (const range of today.ranges) {
      const [start, end] = parseRange(range, now);
      if (now >= start && now <= end) {
        return { isOpen: true, label: `Ouvert · ferme à ${range.split("–")[1]}` };
      }
    }
  }

  // Find the next opening time, scanning today then up to 7 days ahead.
  for (let dayOffset = 0; dayOffset <= 7; dayOffset++) {
    const dayIndex = (now.getDay() + dayOffset) % 7;
    const dayName = DAY_ORDER[dayIndex];
    const day = hours.find((h) => h.day === dayName);
    if (!day) continue;

    for (const range of day.ranges) {
      const checkDate = new Date(now);
      checkDate.setDate(checkDate.getDate() + dayOffset);
      const [start] = parseRange(range, checkDate);
      if (start > now) {
        const dayLabel = dayOffset === 0 ? "aujourd'hui" : dayOffset === 1 ? "demain" : dayName;
        return {
          isOpen: false,
          label: `Fermé · ouvre ${dayLabel} à ${range.split("–")[0]}`,
        };
      }
    }
  }

  return { isOpen: false, label: "Fermé" };
}
