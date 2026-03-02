export type Category = "all" | "vapes" | "pouches" | "liquid";

export interface Flavor {
  name: string;
  ok: boolean;
}

export interface Product {
  slug: string;
  name: string;
  image: string;
  category: Exclude<Category, "all">;
  badge: string;
  badgeColor: string;
  gradient: string;
  flavors: Flavor[];
  // Vape specs
  puffs?: string;
  battery?: string;
  liquid?: string;
  resistance?: string;
  // Pouch specs
  strength?: string;
  weight?: string;
  pouchCount?: string;
  // Liquid specs
  nicotine?: string;
  volume?: string;
  pgvg?: string;
}

export const products: Product[] = [
  {
    slug: "vozol-rave-40k",
    name: "Vozol Rave 40K",
    puffs: "40 000",
    battery: "800mAh",
    liquid: "20ml",
    resistance: "0.8Ω",
    image: "/products/vozol-rave-40k.jpg",
    category: "vapes",
    badge: "NEW",
    badgeColor: "bg-purple-500 text-white",
    gradient: "from-purple-600/20 to-pink-500/10",
    flavors: [
      { name: "Strawmelon Peach", ok: true },
      { name: "Blue Razz", ok: true },
      { name: "Cool Mint", ok: true },
      { name: "Mango Peach", ok: true },
      { name: "Strawberry Ice", ok: true },
      { name: "Double Apple", ok: true },
    ],
  },
  {
    slug: "elf-bar-trio-40k",
    name: "Elf Bar Trio 40K",
    puffs: "40 000",
    battery: "1000mAh",
    liquid: "20ml",
    resistance: "1.2Ω",
    image: "/products/elf-bar-trio-40k.jpg",
    category: "vapes",
    badge: "HIT",
    badgeColor: "bg-amber-500 text-black",
    gradient: "from-blue-600/20 to-amber-500/10",
    flavors: [
      { name: "LA Grape", ok: true },
      { name: "Blueberry Pom Slushy", ok: true },
      { name: "Sour Strawberry Dragonfruit", ok: true },
      { name: "Strawberry Orange Lime", ok: true },
      { name: "Scary Berry", ok: true },
      { name: "Blue Razz", ok: true },
      { name: "Peach Twist", ok: true },
      { name: "Orange Blast", ok: true },
      { name: "Pineapple Lime", ok: true },
      { name: "Sour Apple Ice", ok: true },
    ],
  },
  {
    slug: "vozol-gear-ice-sweet-50k",
    name: "Vozol Gear Ice & Sweet 50K",
    puffs: "50 000",
    battery: "1200mAh",
    liquid: "25ml",
    resistance: "0.8Ω",
    image: "/products/vozol-gear-ice-sweet-50k.jpg",
    category: "vapes",
    badge: "TOP",
    badgeColor: "bg-sky-500 text-white",
    gradient: "from-sky-500/20 to-indigo-400/10",
    flavors: [
      { name: "Blueberry Watermelon", ok: true },
      { name: "Peach Pop Bliss", ok: true },
      { name: "Peach Mango Watermelon", ok: true },
      { name: "Blueberry Grapefruit", ok: true },
      { name: "Watermelon", ok: true },
      { name: "Strawmelon Peach", ok: true },
    ],
  },
  {
    slug: "vozol-rave-50k",
    name: "Vozol Rave 50K Pro",
    puffs: "50 000",
    battery: "1200mAh",
    liquid: "25ml",
    resistance: "0.6Ω",
    image: "/products/vozol-rave-50k.jpg",
    category: "vapes",
    badge: "PRO",
    badgeColor: "bg-emerald-500 text-white",
    gradient: "from-rose-500/20 to-red-400/10",
    flavors: [
      { name: "Lychee Orange Passion Fruit", ok: true },
      { name: "Mixed Berries", ok: true },
      { name: "Love 777", ok: true },
      { name: "Watermelon Sour Peach", ok: true },
      { name: "Watermelon Razz Rancher", ok: true },
      { name: "Strawberry Banana", ok: true },
      { name: "Berry Cherry Lime", ok: true },
    ],
  },
  {
    slug: "cuba-43",
    name: "Cuba 43",
    strength: "43mg",
    weight: "0.6g",
    pouchCount: "20",
    image: "/products/cuba-43.jpg",
    category: "pouches",
    badge: "STRONG",
    badgeColor: "bg-red-600 text-white",
    gradient: "from-neutral-700/20 to-neutral-500/10",
    flavors: [
      { name: "Blueberry", ok: true },
      { name: "Pineapple", ok: true },
      { name: "Apple Juice", ok: true },
      { name: "Grape", ok: true },
      { name: "Cola", ok: true },
      { name: "Tropical Fruit", ok: true },
    ],
  },
  {
    slug: "glick-25",
    name: "Glick 25",
    strength: "25mg",
    weight: "0.5g",
    pouchCount: "20",
    image: "/products/glick-25.jpg",
    category: "pouches",
    badge: "SLIM",
    badgeColor: "bg-sky-600 text-white",
    gradient: "from-sky-600/20 to-blue-500/10",
    flavors: [
      { name: "Lemonberry", ok: true },
      { name: "Poisontwist", ok: true },
      { name: "Pink Berry", ok: true },
      { name: "Citrus Grape", ok: true },
    ],
  },
  {
    slug: "zeus-25",
    name: "Zeus 25",
    strength: "25mg",
    weight: "0.5g",
    pouchCount: "20",
    image: "/products/zeus-25.jpg",
    category: "pouches",
    badge: "MAD",
    badgeColor: "bg-pink-600 text-white",
    gradient: "from-pink-600/20 to-purple-500/10",
    flavors: [
      { name: "Tropical Berry", ok: true },
      { name: "Cherry Pop", ok: true },
      { name: "Legend", ok: true },
    ],
  },
  {
    slug: "elfliq-30ml",
    name: "Elfliq 30ml",
    nicotine: "5%",
    volume: "30ml",
    pgvg: "50/50",
    image: "/products/elfliq-30ml.jpg",
    category: "liquid",
    badge: "NIC SALT",
    badgeColor: "bg-violet-500 text-white",
    gradient: "from-violet-500/20 to-fuchsia-400/10",
    flavors: [
      { name: "Blackcurrant Aniseed", ok: true },
      { name: "Pink Lemonade", ok: true },
      { name: "Elf Jack", ok: true },
      { name: "Apple Pear", ok: true },
      { name: "Blackberry Lemon", ok: true },
      { name: "Strawberry Ice", ok: true },
      { name: "Pink Lemonade Soda", ok: true },
      { name: "Cherry Cola", ok: true },
      { name: "Sour Apple", ok: true },
      { name: "Pink Grapefruit", ok: true },
      { name: "Grape Cherry", ok: true },
      { name: "Green Grape Rose", ok: true },
      { name: "Strawberry Cherry Lemon", ok: true },
      { name: "Cherry Lemon Peach", ok: true },
      { name: "Apple Peach", ok: true },
      { name: "Blueberry Raspberry Pomegranate", ok: true },
      { name: "Strawberry Banana", ok: true },
      { name: "Blueberry Sour Raspberry", ok: true },
      { name: "Jasmine Raspberry", ok: true },
      { name: "Watermelon Cherry", ok: true },
      { name: "Raspberry Lychee", ok: true },
      { name: "Kiwi Passion Fruit Guava", ok: true },
      { name: "Cherry", ok: true },
      { name: "Strawberry Kiwi", ok: true },
      { name: "Pineapple Colada", ok: true },
      { name: "Blueberry Rose Mint", ok: true },
      { name: "Double Apple", ok: true },
      { name: "Strawberry Raspberry Cherry Ice", ok: true },
      { name: "Lemon Lime", ok: true },
      { name: "Sour Watermelon Gummy", ok: true },
    ],
  },
];
