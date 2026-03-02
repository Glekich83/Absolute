"use client";

import { useLocale } from "../i18n/context";
import HeroBanner from "../components/HeroBanner";

export default function ClothingPage() {
  const { t } = useLocale();

  return (
    <section className="max-w-5xl mx-auto px-8 sm:px-4">
      <HeroBanner
        badge={t.clothingHero.badge}
        title={t.clothingHero.title}
        titleAccent={t.clothingHero.titleAccent}
        subtitle={t.clothingHero.subtitle}
      />

      <div className="text-center py-16 sm:py-24">
        <span className="text-4xl sm:text-5xl mb-4 block">👕</span>
        <p className="text-white/40 text-base sm:text-lg">
          {t.clothingHero.subtitle}
        </p>
      </div>
    </section>
  );
}
