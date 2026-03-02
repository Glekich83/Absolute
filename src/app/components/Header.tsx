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
    <header className="sticky top-0 z-50 bg-[#16161a]/[0.03] backdrop-blur-xl">
      <div className="max-w-5xl mx-auto px-8 sm:px-4 h-12 sm:h-14 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <Image
            src="/logo.svg"
            alt="Absolut Shop"
            width={30}
            height={30}
            className="rounded-full sm:w-[34px] sm:h-[34px]"
          />
          <span className="font-extrabold text-[14px] sm:text-[16px] text-white tracking-tight">
            Absolut Shop
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language switcher */}
          <div className="flex rounded-lg overflow-hidden border border-[#2a2a33]">
            {langs.map((l) => (
              <button
                key={l.code}
                onClick={() => setLocale(l.code)}
                className={`px-1.5 sm:px-2 py-1 text-[10px] sm:text-[11px] font-semibold transition-colors ${
                  locale === l.code
                    ? "bg-[#7c3aed] text-white"
                    : "bg-[#1e1e24] text-[#5c5c66] hover:text-white"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <Link href="/" className="hidden sm:block text-[13px] text-[#94949e] hover:text-white transition-colors font-medium">
            {t.header.products}
          </Link>
          <Link href="/clothing" className="hidden sm:block text-[13px] text-[#94949e] hover:text-white transition-colors font-medium">
            {t.header.clothing}
          </Link>
          <a
            href="https://t.me/AbsoluteShopOriginal"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[12px] sm:text-[13px] font-bold px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-[#7c3aed] text-white hover:bg-[#6d28d9] transition-colors"
          >
            <IconTelegram size={14} />
            <span className="hidden sm:inline">{t.header.contact}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
