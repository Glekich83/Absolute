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
      <SpecRow icon={<IconPuffs />} color="text-[#c8ff00]">{product.puffs} {t.product.puffs}</SpecRow>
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
      <SpecRow icon={<IconStrength />} color="text-[#c8ff00]">{t.product.strength}: {product.strength}</SpecRow>
      <SpecRow icon={<IconWeight />} color="text-amber-400">{t.product.weight}: {product.weight}</SpecRow>
      <SpecRow icon={<IconPouch />} color="text-sky-400">{product.pouchCount} {t.product.pouches}</SpecRow>
    </>
  );
}

function LiquidSpecs({ product }: { product: Product }) {
  const { t } = useLocale();
  return (
    <>
      <SpecRow icon={<IconNicotine />} color="text-[#c8ff00]">{t.product.nicotine}: {product.nicotine}</SpecRow>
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
        className="w-full flex items-center justify-between py-3 text-[13px] sm:text-[14px] text-[#8a8a96] hover:text-white transition-colors border-t border-white/[0.06]"
      >
        <span className="flex items-center gap-2">
          <span className="flex gap-1">
            {flavors.slice(0, 5).map((f) => (
              <span
                key={f.name}
                className={`w-1.5 h-1.5 rounded-full ${f.ok ? "bg-[#c8ff00]" : "bg-[#f43f5e]/30"}`}
              />
            ))}
          </span>
          <span>{t.product.flavors}</span>
          <span className="text-[#55555f] text-xs">{available}/{flavors.length}</span>
        </span>
        <IconChevron open={open} />
      </button>

      <div className={`accordion-content ${open ? "open" : ""}`}>
        <div>
          <div className="pb-3 pt-1 space-y-0.5">
            {flavors.map((f) => (
              <div
                key={f.name}
                className={`flex items-center gap-2.5 py-1.5 px-3 rounded-lg transition-colors ${
                  f.ok ? "hover:bg-white/[0.03]" : ""
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                    f.ok ? "bg-[#c8ff00]" : "bg-[#f43f5e]/30"
                  }`}
                />
                <span
                  className={`text-[13px] ${
                    f.ok ? "text-[#c4c4cc]" : "text-[#55555f] line-through"
                  }`}
                >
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
    <div className="card-glow bg-white/[0.03] backdrop-blur-sm rounded-2xl overflow-hidden border border-white/[0.06] hover:border-white/[0.12] transition-all duration-400 group">
      {/* Image */}
      <div className={`relative h-52 sm:h-56 bg-gradient-to-br ${product.gradient} bg-[#111118] flex items-center justify-center overflow-hidden`}>
        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/40 to-transparent z-[1]" />
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={400}
          className="object-contain h-full w-full p-4 relative z-[2] group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute top-3 left-3 z-[3] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.15em] px-2.5 sm:px-3 py-1 rounded-lg ${product.badgeColor}`}
          >
            {product.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">
        <h3 className="font-display text-[22px] sm:text-[26px] text-white tracking-wider leading-none mb-1">
          {product.name.toUpperCase()}
        </h3>
        <p className="text-[12px] sm:text-[13px] text-[#55555f] mb-4 leading-relaxed line-clamp-2">
          {tagline}
        </p>

        <div className="space-y-2 mb-4">
          <Specs product={product} />
        </div>

        <FlavorsAccordion flavors={product.flavors} />
      </div>
    </div>
  );
}
