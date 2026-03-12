"use client";

import { useLocale } from "../i18n/context";
import HeroBanner from "../components/HeroBanner";

export default function ClothingPage() {
  const { t } = useLocale();

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6">
      <HeroBanner
        badge={t.clothingHero.badge}
        title={t.clothingHero.title}
        titleAccent={t.clothingHero.titleAccent}
        subtitle={t.clothingHero.subtitle}
      />

      <div className="text-center py-20 sm:py-28">
        <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-white/[0.03] border border-white/[0.06] mb-6">
          <span className="text-4xl sm:text-5xl">👕</span>
        </div>
        <p className="text-[#55555f] text-base sm:text-lg font-medium">
          {t.clothingHero.subtitle}
        </p>
      </div>
    </section>
  );
}
