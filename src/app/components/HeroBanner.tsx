type Props = {
  badge: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  pill?: string;
};

export default function HeroBanner({ badge, title, titleAccent, subtitle, pill }: Props) {
  return (
    <div className="relative overflow-hidden mb-8 sm:mb-12 py-10 sm:py-16 lg:py-20">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#c8ff00]/[0.03] rounded-full blur-[80px]" />
      <div className="absolute bottom-0 left-1/4 w-48 h-48 bg-[#c8ff00]/[0.02] rounded-full blur-[60px]" />

      <div className="relative">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#c8ff00] bg-[#c8ff00]/[0.08] border border-[#c8ff00]/[0.15] rounded-full px-4 sm:px-5 py-1.5 sm:py-2 mb-5 sm:mb-6 animate-slideDown">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c8ff00] animate-glow" />
          {badge}
        </div>

        {/* Title */}
        <h1 className="font-display text-[clamp(3rem,10vw,7rem)] leading-[0.9] tracking-wider text-white mb-4 sm:mb-5 animate-slideUp">
          {title}
          <br />
          <span className="text-[#c8ff00]">
            {titleAccent}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-[#8a8a96] text-sm sm:text-lg max-w-md leading-relaxed mb-6 sm:mb-8 animate-slideUp stagger-2">
          {subtitle}
        </p>

        {/* Payment pill */}
        {pill && (
          <div className="flex flex-wrap gap-2 animate-slideUp stagger-3">
            <span className="text-xs sm:text-sm font-medium bg-white/[0.04] backdrop-blur-sm text-[#8a8a96] px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border border-white/[0.06]">
              {pill}
            </span>
          </div>
        )}
      </div>

      {/* Bottom line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c8ff00]/20 to-transparent" />
    </div>
  );
}
