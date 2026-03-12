"use client";

import { useLocale } from "../i18n/context";
import { IconTelegram } from "./Icons";

export default function Footer() {
  const { t } = useLocale();

  return (
    <footer className="relative max-w-6xl mx-auto px-4 sm:px-6">
      {/* Top divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      {/* CTA Section */}
      <div className="py-12 sm:py-16 text-center">
        <p className="font-display text-[clamp(1.5rem,5vw,3rem)] tracking-wider text-white mb-3">
          {t.footer.telegramCTA.toUpperCase()}
        </p>
        <a
          href="https://t.me/AbsoluteShopOriginal"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-3 sm:py-3.5 rounded-2xl bg-[#c8ff00] text-[#0a0a0f] text-sm sm:text-base font-bold hover:bg-[#d4ff33] transition-all duration-300 hover:shadow-[0_0_30px_#c8ff0025] hover:scale-[1.02]"
        >
          <IconTelegram size={18} />
          {t.header.contact}
        </a>
      </div>

      {/* Info pills */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8 sm:mb-10">
        {[
          { emoji: "💰", text: t.footer.bestPrices },
          { emoji: "💳", text: t.footer.payment },
          { emoji: "✅", text: t.footer.original },
        ].map(({ emoji, text }) => (
          <span
            key={text}
            className="text-xs sm:text-sm text-[#8a8a96] bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-full px-4 sm:px-5 py-2 sm:py-2.5"
          >
            {emoji} {text}
          </span>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.06] py-5 sm:py-6 flex items-center justify-between">
        <span className="text-xs sm:text-sm text-[#55555f]">
          {t.footer.copyright}
        </span>
        <span className="text-[10px] sm:text-xs font-bold text-[#f43f5e]/50 border border-[#f43f5e]/15 rounded-lg px-2.5 py-1">
          18+
        </span>
      </div>
    </footer>
  );
}
