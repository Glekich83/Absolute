"use client";

import { useLocale } from "../i18n/context";
import { IconTelegram } from "./Icons";

export default function Footer() {
  const { t } = useLocale();

  return (
    <footer className="max-w-5xl mx-auto px-3 sm:px-4 pt-8 sm:pt-12 pb-6 sm:pb-8">
      {/* Info pills */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-6 sm:mb-8">
        <span className="text-xs sm:text-sm text-[#94949e] bg-[#1e1e24]/80 backdrop-blur-sm border border-[#2a2a33] rounded-xl sm:rounded-2xl px-3 sm:px-5 py-2 sm:py-2.5">
          💰 {t.footer.bestPrices}
        </span>
        <span className="text-xs sm:text-sm text-[#94949e] bg-[#1e1e24]/80 backdrop-blur-sm border border-[#2a2a33] rounded-xl sm:rounded-2xl px-3 sm:px-5 py-2 sm:py-2.5">
          💳 {t.footer.payment}
        </span>
        <span className="text-xs sm:text-sm text-[#94949e] bg-[#1e1e24]/80 backdrop-blur-sm border border-[#2a2a33] rounded-xl sm:rounded-2xl px-3 sm:px-5 py-2 sm:py-2.5">
          ✅ {t.footer.original}
        </span>
      </div>

      {/* Telegram CTA */}
      <div className="text-center mb-6 sm:mb-8">
        <p className="text-sm sm:text-base text-[#5c5c66] mb-3 sm:mb-4">
          {t.footer.telegramCTA}
        </p>
        <a
          href="https://t.me/AbsoluteShopOriginal"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 sm:gap-2.5 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-[#7c3aed] text-white text-sm sm:text-base font-bold hover:bg-[#6d28d9] transition-colors shadow-lg shadow-purple-500/10"
        >
          <IconTelegram size={18} />
          @AbsoluteShopOriginal
        </a>
      </div>

      {/* Bottom */}
      <div className="border-t border-[#2a2a33] pt-4 sm:pt-5 flex items-center justify-between">
        <span className="text-xs sm:text-sm text-[#5c5c66]">
          {t.footer.copyright}
        </span>
        <span className="text-[10px] sm:text-xs font-bold text-[#f43f5e]/60 border border-[#f43f5e]/20 rounded-lg px-2 py-1">
          18+
        </span>
      </div>
    </footer>
  );
}
