type Props = {
  badge: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  pill?: string;
};

export default function HeroBanner({ badge, title, titleAccent, subtitle, pill }: Props) {
  return (
    <div className="relative rounded-2xl overflow-hidden mb-6 sm:mb-8 bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm">
      <div className="px-4 py-8 sm:px-10 sm:py-14">
        <div className="inline-block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-purple-400 bg-purple-500/10 border border-purple-500/20 rounded-full px-3 sm:px-4 py-1 sm:py-1.5 mb-3 sm:mb-4">
          {badge}
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white mb-2 sm:mb-3 leading-[1.1]">
          {title}<br />
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400 bg-clip-text text-transparent">
            {titleAccent}
          </span>
        </h1>
        <p className="text-white/50 text-sm sm:text-lg mb-4 sm:mb-6 max-w-md leading-relaxed">
          {subtitle}
        </p>
        {pill && (
          <div className="flex flex-wrap gap-2">
            <span className="text-xs sm:text-sm font-bold bg-white/10 backdrop-blur-sm text-white/90 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-white/10">
              {pill}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
