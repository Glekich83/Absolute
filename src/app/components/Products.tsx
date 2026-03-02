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
    <section id="products" className="max-w-5xl mx-auto px-3 sm:px-4">
      <HeroBanner />

      <div className="flex gap-1.5 sm:gap-2 mb-6 sm:mb-8 overflow-x-auto pb-1 scrollbar-none">
        {tabs.map((tItem) => (
          <button
            key={tItem.value}
            onClick={() => setTab(tItem.value)}
            className={`flex items-center gap-1 sm:gap-2 px-3 sm:px-5 py-2 sm:py-3 rounded-lg sm:rounded-xl text-[11px] sm:text-[15px] font-semibold whitespace-nowrap transition-all duration-200 ${
              tab === tItem.value
                ? "bg-[#7c3aed] text-white shadow-lg shadow-purple-500/20"
                : "bg-[#1e1e24]/80 text-[#94949e] hover:text-white border border-[#2a2a33] hover:border-[#3a3a44]"
            }`}
          >
            <span className="text-sm sm:text-lg">{tItem.emoji}</span>
            {tItem.label}
            <span className={`text-[10px] sm:text-xs ${tab === tItem.value ? "text-white/50" : "text-[#5c5c66]"}`}>
              {tItem.count}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
        {filtered.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  );
}
