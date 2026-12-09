import type { BannerStatsProps } from '@/lib/block-types';

export default function BannerStats({
  id,
  badge,
  title,
  subtitle,
  description,
  backgroundImage,
  overlayOpacity = 0.5,
  stats,
}: BannerStatsProps) {
  return (
    <section
      id={id}
      className="relative flex min-h-[50vh] flex-col justify-center overflow-hidden pt-[60px] text-white md:min-h-[60vh] md:pt-[80px]"
    >
      {backgroundImage && (
        <div className="absolute left-0 top-0 -z-[1] h-full w-full">
          <img
            src={backgroundImage.src}
            alt={backgroundImage.alt}
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div
            className="absolute left-0 top-0 z-[1] h-full w-full bg-black"
            style={{ opacity: overlayOpacity }}
          />
        </div>
      )}

      <div className="site-container relative z-[2] flex flex-1 items-center justify-center py-[40px] md:py-[60px]">
        <div className="w-full text-center">
          {badge && (
            <div className="mb-20 inline-flex items-center justify-center rounded-[40px] border-t border-b border-t-rapier-blue border-b-rapier-pink bg-rapier-primary px-8 py-[10px] text-[1.5rem] font-semibold uppercase tracking-[0.15em] shadow-[0_4px_6px_rgba(0,0,0,0.1)]">
              {badge}
            </div>
          )}
          <h1 className="mb-[30px] text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.1] tracking-[-0.02em]">
            {title}
          </h1>
          {subtitle && (
            <h4 className="mb-5 text-[clamp(1.5rem,3vw,2.35rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
              {subtitle}
            </h4>
          )}
          {description && (
            <p className="mx-auto mb-0 max-w-[900px] text-[clamp(1.125rem,2vw,1.5rem)] leading-[1.6]">
              {description}
            </p>
          )}
        </div>
      </div>

      {stats.length > 0 && (
        <div className="relative z-[2] border-t border-white/10 bg-[rgba(30,30,50,0.9)] py-[30px] backdrop-blur-[10px] md:py-[40px]">
          <div className="site-container">
            <div className="grid grid-cols-1 gap-y-[30px] sm:grid-cols-2 lg:grid-cols-3 xl:flex xl:flex-nowrap xl:items-start xl:justify-between xl:gap-[10px]">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="mb-5 p-0 text-center md:mb-0 xl:min-w-0 xl:max-w-[150px] xl:flex-1"
                >
                  <div className="mb-[10px] text-[clamp(2rem,4vw,3rem)] font-bold leading-none tracking-[-0.02em]">
                    {stat.number}
                  </div>
                  <div className="whitespace-normal break-words text-white/80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
