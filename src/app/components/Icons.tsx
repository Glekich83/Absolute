import { ReactNode } from "react";

const svgProps = {
  className: "w-4 h-4 sm:w-[18px] sm:h-[18px]",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const IconPuffs = () => (
  <svg {...svgProps}>
    <path d="M8 16c0 2-2 4-2 4M12 16c0 2-2 4-2 4M16 16c0 2-2 4-2 4" />
    <path d="M3 12h18" />
    <rect x="4" y="4" width="16" height="8" rx="2" />
  </svg>
);

export const IconBattery = () => (
  <svg {...svgProps}>
    <rect x="2" y="7" width="18" height="10" rx="2" />
    <path d="M22 11v2" />
    <path d="M6 11v2" />
    <path d="M10 11v2" />
    <path d="M14 11v2" />
  </svg>
);

export const IconDroplet = () => (
  <svg {...svgProps}>
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
  </svg>
);

export const IconResistance = () => (
  <svg {...svgProps}>
    <path d="M2 12h3l2-3 3 6 3-6 2 3h3" />
    <circle cx="20" cy="12" r="1" />
    <circle cx="4" cy="12" r="1" />
  </svg>
);

export const IconStrength = () => (
  <svg {...svgProps}>
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
  </svg>
);

export const IconWeight = () => (
  <svg {...svgProps}>
    <path d="M12 3a4 4 0 0 0-4 4c0 .6.1 1.1.4 1.6L4 21h16l-4.4-12.4c.3-.5.4-1 .4-1.6a4 4 0 0 0-4-4z" />
  </svg>
);

export const IconPouch = () => (
  <svg {...svgProps}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M7 7V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
    <path d="M12 11v4" />
    <path d="M10 13h4" />
  </svg>
);

export const IconNicotine = () => (
  <svg {...svgProps}>
    <path d="M12 2v6l3-3" />
    <path d="M12 8l-3-3" />
    <circle cx="12" cy="16" r="6" />
    <path d="M12 13v6" />
    <path d="M9 16h6" />
  </svg>
);

export const IconVolume = () => (
  <svg {...svgProps}>
    <path d="M8 2h8l2 10H6L8 2z" />
    <rect x="5" y="12" width="14" height="10" rx="1" />
    <path d="M10 16h4" />
  </svg>
);

export const IconRatio = () => (
  <svg {...svgProps}>
    <circle cx="8" cy="8" r="5" />
    <circle cx="16" cy="16" r="5" />
    <path d="M18.5 5.5L5.5 18.5" />
  </svg>
);

export const IconChevron = ({ open }: { open: boolean }) => (
  <svg
    className={`w-4 h-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export const IconTelegram = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
);

export function SpecRow({ icon, color, children }: { icon: ReactNode; color: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className={`${color} opacity-80`}>{icon}</span>
      <span className="text-[13px] sm:text-[14px] text-[#b0b0ba]">{children}</span>
    </div>
  );
}
