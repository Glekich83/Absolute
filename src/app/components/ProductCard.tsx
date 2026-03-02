"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale } from "../i18n/context";
import type { Product } from "../data/products";
import { translateFlavor } from "../data/flavorNames";
import {
  IconPuffs, IconBattery, IconDroplet, IconResistance,
  IconStrength, IconWeight, IconPouch,
  IconNicotine, IconVolume, IconRatio,
  IconChevron, SpecRow,
} from "./Icons";

function VapeSpecs({ product }: { product: Product }) {
  const { t } = useLocale();
  return (
    <>
      <SpecRow icon={<IconPuffs />} color="text-purple-400">{product.puffs} {t.product.puffs}</SpecRow>
      <SpecRow icon={<IconBattery />} color="text-emerald-400">{product.battery}</SpecRow>
      <SpecRow icon={<IconDroplet />} color="text-sky-400">{product.liquid}</SpecRow>
      {product.resistance && (
        <SpecRow icon={<IconResistance />} color="text-amber-400">{product.resistance}</SpecRow>
      )}
    </>
  );
}

function PouchSpecs({ product }: { product: Product }) {
  const { t } = useLocale();
  return (
    <>
      <SpecRow icon={<IconStrength />} color="text-red-400">{t.product.strength}: {product.strength}</SpecRow>
      <SpecRow icon={<IconWeight />} color="text-amber-400">{t.product.weight}: {product.weight}</SpecRow>
      <SpecRow icon={<IconPouch />} color="text-sky-400">{product.pouchCount} {t.product.pouches}</SpecRow>
    </>
  );
}

function LiquidSpecs({ product }: { product: Product }) {
  const { t } = useLocale();
  return (
    <>
      <SpecRow icon={<IconNicotine />} color="text-violet-400">{t.product.nicotine}: {product.nicotine}</SpecRow>
      <SpecRow icon={<IconVolume />} color="text-sky-400">{t.product.volume}: {product.volume}</SpecRow>
      <SpecRow icon={<IconRatio />} color="text-emerald-400">PG/VG: {product.pgvg}</SpecRow>
    </>
  );
}

const specsMap = {
  vapes: VapeSpecs,
  pouches: PouchSpecs,
  liquid: LiquidSpecs,
} as const;

function FlavorsAccordion({ flavors }: { flavors: Product["flavors"] }) {
  const [open, setOpen] = useState(false);
  const { t, locale } = useLocale();
  const available = flavors.filter((f) => f.ok).length;

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-2.5 sm:py-3 text-[13px] sm:text-[15px] text-[#94949e] hover:text-white transition-colors border-t border-[#2a2a33]"
      >
        <span className="flex items-center gap-1.5 sm:gap-2">
          <span className="flex gap-0.5 sm:gap-1">
            {flavors.slice(0, 4).map((f) => (
              <span
                key={f.name}
                className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${f.ok ? "bg-emerald-400" : "bg-rose-400/40"}`}
              />
            ))}
          </span>
          {t.product.flavors}
          <span className="text-[#5c5c66]">{available} {t.product.of} {flavors.length}</span>
        </span>
        <IconChevron open={open} />
      </button>

      <div className={`accordion-content ${open ? "open" : ""}`}>
        <div>
          <div className="pb-2 sm:pb-3 pt-1 space-y-0.5 sm:space-y-1">
            {flavors.map((f) => (
              <div
                key={f.name}
                className={`flex items-center gap-2 sm:gap-2.5 py-1.5 sm:py-2 px-2 sm:px-3 rounded-lg sm:rounded-xl ${f.ok ? "bg-[#16161a]/60" : ""}`}
              >
                <span className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full shrink-0 ${f.ok ? "bg-emerald-400" : "bg-rose-400/40"}`} />
                <span className={`text-[13px] sm:text-[15px] ${f.ok ? "text-[#d4d4d8]" : "text-[#5c5c66] line-through"}`}>
                  {translateFlavor(f.name, locale)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const { t } = useLocale();
  const tagline = t.product.taglines[product.slug] ?? "";
  const Specs = specsMap[product.category];

  return (
    <div className="bg-[#1e1e24]/90 backdrop-blur-sm rounded-xl sm:rounded-2xl overflow-hidden border border-[#2a2a33] hover:border-purple-500/30 transition-all duration-300 group">
      <div className={`relative h-56 sm:h-56 bg-gradient-to-br ${product.gradient} bg-[#16161a] flex items-center justify-center overflow-hidden`}>
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={400}
          className="object-contain h-full w-full p-3 sm:p-4 group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className={`absolute top-2 left-2 sm:top-3 sm:left-3 text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg sm:rounded-xl shadow-lg ${product.badgeColor}`}>
            {product.badge}
          </span>
        )}
      </div>

      <div className="p-3 sm:p-5">
        <h3 className="font-extrabold text-base sm:text-xl text-white leading-tight">{product.name}</h3>
        <p className="text-[11px] sm:text-sm text-[#7b7b85] mt-0.5 sm:mt-1 mb-3 sm:mb-5 leading-relaxed line-clamp-2">{tagline}</p>

        <div className="space-y-1.5 sm:space-y-2.5 mb-3 sm:mb-5">
          <Specs product={product} />
        </div>

        <FlavorsAccordion flavors={product.flavors} />
      </div>
    </div>
  );
}
