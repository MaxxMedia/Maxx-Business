import type { IconTextItem } from '@/lib/block-types';

export interface IconTextGridProps {
  id?: string;
  backgroundColor?: string;
  items: IconTextItem[];
}

export default function IconTextGrid({ id, backgroundColor, items }: IconTextGridProps) {
  return (
    <section id={id} style={backgroundColor ? { backgroundColor } : undefined}>
      <div className="site-container py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex h-full flex-col items-center gap-4 text-center md:flex-row md:items-start md:gap-6 md:text-left lg:gap-8"
            >
              <div className="w-auto shrink-0">
                <img
                  src={item.iconSrc}
                  alt={item.iconAlt}
                  decoding="async"
                  loading="lazy"
                  className="h-auto w-full object-contain"
                />
              </div>
              <div className="flex-1">
                <h5 className="mb-4 text-[1.5rem] font-bold leading-[1.2] text-rapier-purple lg:text-[1.75rem]">
                  {item.title}
                </h5>
                <p className="mb-0 text-[1.125rem] leading-[1.5] text-white opacity-90">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
