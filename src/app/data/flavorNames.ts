import type { Locale } from "../i18n/locales";

const translations: Record<string, { ru: string; lv: string }> = {
  // ─── Vozol Rave 40K ───
  "Strawmelon Peach": { ru: "Клубника Арбуз Персик", lv: "Zemene Arbūzs Persiks" },
  "Blue Razz": { ru: "Голубая Малина", lv: "Zilā Avene" },
  "Cool Mint": { ru: "Свежая Мята", lv: "Vēsā Piparmētra" },
  "Mango Peach": { ru: "Манго Персик", lv: "Mango Persiks" },
  "Strawberry Ice": { ru: "Клубника Айс", lv: "Zemene Ledus" },
  "Double Apple": { ru: "Двойное Яблоко", lv: "Dubultais Ābols" },

  // ─── Elf Bar Trio 40K ───
  "LA Grape": { ru: "LA Виноград", lv: "LA Vīnoga" },
  "Blueberry Pom Slushy": { ru: "Черника Гранат Слаш", lv: "Mellene Granātābols Slašs" },
  "Sour Strawberry Dragonfruit": { ru: "Кислая Клубника Драгонфрут", lv: "Skābā Zemene Pūķauglis" },
  "Strawberry Orange Lime": { ru: "Клубника Апельсин Лайм", lv: "Zemene Apelsīns Laims" },
  "Scary Berry": { ru: "Страшная Ягода", lv: "Biedējošā Oga" },
  "Peach Twist": { ru: "Персиковый Твист", lv: "Persiku Tvists" },
  "Orange Blast": { ru: "Апельсиновый Взрыв", lv: "Apelsīnu Sprādziens" },
  "Pineapple Lime": { ru: "Ананас Лайм", lv: "Ananāss Laims" },
  "Sour Apple Ice": { ru: "Кислое Яблоко Айс", lv: "Skābais Ābols Ledus" },

  // ─── Vozol Gear Ice & Sweet 50K ───
  "Blueberry Watermelon": { ru: "Черника Арбуз", lv: "Mellene Arbūzs" },
  "Peach Pop Bliss": { ru: "Персик Поп Блисс", lv: "Persiku Pop Svētlaime" },
  "Peach Mango Watermelon": { ru: "Персик Манго Арбуз", lv: "Persiks Mango Arbūzs" },
  "Blueberry Grapefruit": { ru: "Черника Грейпфрут", lv: "Mellene Greipfrūts" },
  "Watermelon": { ru: "Арбуз", lv: "Arbūzs" },

  // ─── Vozol Rave 50K Pro ───
  "Lychee Orange Passion Fruit": { ru: "Личи Апельсин Маракуйя", lv: "Ličī Apelsīns Pasiflora" },
  "Mixed Berries": { ru: "Ягодный Микс", lv: "Ogu Mikss" },
  "Love 777": { ru: "Love 777", lv: "Love 777" },
  "Watermelon Sour Peach": { ru: "Арбуз Кислый Персик", lv: "Arbūzs Skābais Persiks" },
  "Watermelon Razz Rancher": { ru: "Арбуз Малина Ранчер", lv: "Arbūzs Avene Rančers" },
  "Strawberry Banana": { ru: "Клубника Банан", lv: "Zemene Banāns" },
  "Berry Cherry Lime": { ru: "Ягода Вишня Лайм", lv: "Oga Ķirsis Laims" },

  // ─── Cuba 43 ───
  "Blueberry": { ru: "Черника", lv: "Mellene" },
  "Pineapple": { ru: "Ананас", lv: "Ananāss" },
  "Apple Juice": { ru: "Яблочный Сок", lv: "Ābolu Sula" },
  "Grape": { ru: "Виноград", lv: "Vīnoga" },
  "Cola": { ru: "Кола", lv: "Kola" },
  "Tropical Fruit": { ru: "Тропические Фрукты", lv: "Tropu Augļi" },

  // ─── Glick 25 ───
  "Lemonberry": { ru: "Лимонная Ягода", lv: "Citronu Oga" },
  "Poisontwist": { ru: "Poisontwist", lv: "Poisontwist" },
  "Pink Berry": { ru: "Розовая Ягода", lv: "Rozā Oga" },
  "Citrus Grape": { ru: "Цитрус Виноград", lv: "Citrusu Vīnoga" },

  // ─── Zeus 25 ───
  "Tropical Berry": { ru: "Тропическая Ягода", lv: "Tropu Oga" },
  "Cherry Pop": { ru: "Вишнёвый Поп", lv: "Ķiršu Pops" },
  "Legend": { ru: "Legend", lv: "Legend" },

  // ─── Elfliq 30ml ───
  "Blackcurrant Aniseed": { ru: "Чёрная Смородина Анис", lv: "Upeņu Anīss" },
  "Pink Lemonade": { ru: "Розовый Лимонад", lv: "Rozā Limonāde" },
  "Elf Jack": { ru: "Elf Jack", lv: "Elf Jack" },
  "Apple Pear": { ru: "Яблоко Груша", lv: "Ābols Bumbieris" },
  "Blackberry Lemon": { ru: "Ежевика Лимон", lv: "Kazene Citrons" },
  "Pink Lemonade Soda": { ru: "Розовый Лимонад Сода", lv: "Rozā Limonādes Soda" },
  "Cherry Cola": { ru: "Вишнёвая Кола", lv: "Ķiršu Kola" },
  "Sour Apple": { ru: "Кислое Яблоко", lv: "Skābais Ābols" },
  "Pink Grapefruit": { ru: "Розовый Грейпфрут", lv: "Rozā Greipfrūts" },
  "Grape Cherry": { ru: "Виноград Вишня", lv: "Vīnoga Ķirsis" },
  "Green Grape Rose": { ru: "Зелёный Виноград Роза", lv: "Zaļā Vīnoga Roze" },
  "Strawberry Cherry Lemon": { ru: "Клубника Вишня Лимон", lv: "Zemene Ķirsis Citrons" },
  "Cherry Lemon Peach": { ru: "Вишня Лимон Персик", lv: "Ķirsis Citrons Persiks" },
  "Apple Peach": { ru: "Яблоко Персик", lv: "Ābols Persiks" },
  "Blueberry Raspberry Pomegranate": { ru: "Черника Малина Гранат", lv: "Mellene Avene Granātābols" },
  "Blueberry Sour Raspberry": { ru: "Черника Кислая Малина", lv: "Mellene Skābā Avene" },
  "Jasmine Raspberry": { ru: "Жасмин Малина", lv: "Jasmīns Avene" },
  "Watermelon Cherry": { ru: "Арбуз Вишня", lv: "Arbūzs Ķirsis" },
  "Raspberry Lychee": { ru: "Малина Личи", lv: "Avene Ličī" },
  "Kiwi Passion Fruit Guava": { ru: "Киви Маракуйя Гуава", lv: "Kivi Pasiflora Gvajave" },
  "Cherry": { ru: "Вишня", lv: "Ķirsis" },
  "Strawberry Kiwi": { ru: "Клубника Киви", lv: "Zemene Kivi" },
  "Pineapple Colada": { ru: "Пина Колада", lv: "Ananāsu Kolāda" },
  "Blueberry Rose Mint": { ru: "Черника Роза Мята", lv: "Mellene Roze Piparmētra" },
  "Strawberry Raspberry Cherry Ice": { ru: "Клубника Малина Вишня Айс", lv: "Zemene Avene Ķirsis Ledus" },
  "Lemon Lime": { ru: "Лимон Лайм", lv: "Citrons Laims" },
  "Sour Watermelon Gummy": { ru: "Кислый Арбуз Жвачка", lv: "Skābā Arbūza Gumija" },
};

export function translateFlavor(name: string, locale: Locale): string {
  if (locale === "en") return name;
  return translations[name]?.[locale] ?? name;
}
