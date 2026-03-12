"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "../i18n/context";
import type { Locale } from "../i18n/locales";
import { IconTelegram } from "./Icons";

const langs: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
  { code: "lv", label: "LV" },
];

export default function Header() {
  const { locale, setLocale, t } = useLocale();

  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-3">
        <div className="flex items-center justify-between h-12 sm:h-14 px-4 sm:px-6 rounded-2xl bg-white/[0.04] backdrop-blur-2xl border border-white/[0.06]">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <Image
              src="/logo.svg"
              alt="Absolut Shop"
              width={28}
              height={28}
              className="rounded-full sm:w-[32px] sm:h-[32px] transition-transform duration-300 group-hover:scale-110"
            />
            <span className="font-display text-[20px] sm:text-[24px] text-white tracking-wider leading-none pt-0.5">
              ABSOLUT
            </span>
          </a>

          {/* Right side */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            {/* Nav links — desktop */}
            <nav className="hidden sm:flex items-center gap-1">
              <Link
                href="/"
                className="px-3 py-1.5 text-[13px] text-[#8a8a96] hover:text-white transition-colors font-medium rounded-lg hover:bg-white/[0.04]"
              >
                {t.header.products}
              </Link>
              <Link
                href="/clothing"
                className="px-3 py-1.5 text-[13px] text-[#8a8a96] hover:text-white transition-colors font-medium rounded-lg hover:bg-white/[0.04]"
              >
                {t.header.clothing}
              </Link>
            </nav>

            {/* Separator */}
            <div className="hidden sm:block w-px h-5 bg-white/[0.08]" />

            {/* Language switcher */}
            <div className="flex rounded-lg overflow-hidden">
              {langs.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLocale(l.code)}
                  className={`px-2 sm:px-2.5 py-1.5 text-[10px] sm:text-[11px] font-semibold tracking-wider transition-all duration-200 ${
                    locale === l.code
                      ? "bg-[#c8ff00] text-[#0a0a0f]"
                      : "bg-white/[0.04] text-[#55555f] hover:text-white"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            {/* Telegram CTA */}
            <a
              href="https://t.me/AbsoluteShopOriginal"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[12px] sm:text-[13px] font-bold px-3 sm:px-4 py-2 rounded-xl bg-[#c8ff00] text-[#0a0a0f] hover:bg-[#d4ff33] transition-all duration-200 hover:shadow-[0_0_20px_#c8ff0030]"
            >
              <IconTelegram size={14} />
              <span className="hidden sm:inline">{t.header.contact}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
