"use client";

import { useState } from "react";
import { useLocale } from "../i18n/context";
import { products, type Category } from "../data/products";
import HeroBanner from "./HeroBanner";
import ProductCard from "./ProductCard";

export default function Products() {
  const [tab, setTab] = useState<Category>("all");
  const { t } = useLocale();
  const filtered = tab === "all" ? products : products.filter((p) => p.category === tab);

  const tabs: { label: string; value: Category; emoji: string; count: number }[] = [
    { label: t.tabs.all, value: "all", emoji: "🔥", count: products.length },
    { label: t.tabs.vapes, value: "vapes", emoji: "💨", count: products.filter((p) => p.category === "vapes").length },
    { label: t.tabs.pouches, value: "pouches", emoji: "🫙", count: products.filter((p) => p.category === "pouches").length },
    { label: t.tabs.liquid, value: "liquid", emoji: "🧪", count: products.filter((p) => p.category === "liquid").length },
  ];

  return (
    <section id="products" className="max-w-6xl mx-auto px-4 sm:px-6">
      <HeroBanner
        badge={t.hero.badge}
        title={t.hero.title}
        titleAccent={t.hero.titleAccent}
        subtitle={t.hero.subtitle}
        pill={t.hero.pillPayment}
      />

      {/* Category tabs */}
      <div className="flex gap-2 sm:gap-3 mb-8 sm:mb-10 overflow-x-auto scrollbar-none pb-1">
        {tabs.map((tItem) => (
          <button
            key={tItem.value}
            onClick={() => setTab(tItem.value)}
            className={`flex items-center gap-1.5 sm:gap-2.5 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl text-[12px] sm:text-[14px] font-semibold whitespace-nowrap transition-all duration-300 ${
              tab === tItem.value
                ? "bg-[#c8ff00] text-[#0a0a0f] shadow-[0_0_20px_#c8ff0020]"
                : "bg-white/[0.04] text-[#8a8a96] hover:text-white border border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.06]"
            }`}
          >
            <span className="text-sm sm:text-base">{tItem.emoji}</span>
            <span>{tItem.label}</span>
            <span
              className={`text-[10px] sm:text-xs font-bold px-1.5 py-0.5 rounded-md ${
                tab === tItem.value
                  ? "bg-[#0a0a0f]/15 text-[#0a0a0f]/70"
                  : "bg-white/[0.06] text-[#55555f]"
              }`}
            >
              {tItem.count}
            </span>
          </button>
        ))}
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {filtered.map((p, i) => (
          <div key={p.slug} className={`animate-slideUp stagger-${Math.min(i + 1, 8)}`}>
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
