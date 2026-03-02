"use client";

import { useLocale } from "../i18n/context";

export default function HeroBanner() {
  const { t } = useLocale();

  return (
    <div className="relative rounded-2xl overflow-hidden mb-6 sm:mb-8 bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm">
      <div className="px-4 py-8 sm:px-10 sm:py-14">
        <div className="inline-block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-purple-400 bg-purple-500/10 border border-purple-500/20 rounded-full px-3 sm:px-4 py-1 sm:py-1.5 mb-3 sm:mb-4">
          {t.hero.badge}
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white mb-2 sm:mb-3 leading-[1.1]">
          {t.hero.title}<br />
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400 bg-clip-text text-transparent">
            {t.hero.titleAccent}
          </span>
        </h1>
        <p className="text-white/50 text-sm sm:text-lg mb-4 sm:mb-6 max-w-md leading-relaxed">
          {t.hero.subtitle}
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs sm:text-sm font-bold bg-white/10 backdrop-blur-sm text-white/90 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-white/10">
            {t.hero.pillDiscount}
          </span>
          <span className="text-xs sm:text-sm font-bold bg-white/10 backdrop-blur-sm text-white/90 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-white/10">
            {t.hero.pillPayment}
          </span>
        </div>
      </div>
    </div>
  );
}
