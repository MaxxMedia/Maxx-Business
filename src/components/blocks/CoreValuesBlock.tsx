import RichText from '@/components/RichText';
import type { RichSlot } from '@/lib/block-types';

export interface CoreValueItem {
  iconSrc: string;
  iconAlt: string;
  title: string;
  description: RichSlot;
}

export interface CoreValuesBlockProps {
  id?: string;
  backgroundColor?: string;
  items: CoreValueItem[];
}

export default function CoreValuesBlock({ id, backgroundColor, items }: CoreValuesBlockProps) {
  return (
    <section
      id={id}
      className="relative py-[60px] pb-12 text-white md:py-[80px] lg:py-4"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div className="site-container py-4">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(180px,1fr))] lg:gap-10 xl:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] xl:gap-12">
          {items.map((item, idx) => (
            <div key={idx} className="group flex flex-col items-start text-left">
              <div className="relative mb-6 flex h-[90px] w-[90px] items-start justify-start md:h-[100px] lg:mb-8 lg:h-[120px] lg:w-[120px]">
                <img
                  src={item.iconSrc}
                  alt={item.iconAlt}
                  decoding="async"
                  loading="lazy"
                  className="relative z-[2] h-full w-full object-contain drop-shadow-[0_0_20px_rgba(169,124,202,0.6)] transition-all duration-300 group-hover:-translate-y-[5px] group-hover:drop-shadow-[0_0_30px_rgba(169,124,202,0.8)]"
                />
                <div className="absolute -bottom-[10px] left-0 z-[1] h-5 w-4/5 rounded-full bg-[linear-gradient(180deg,rgba(169,124,202,0.3),transparent)] blur-[8px]" />
              </div>
              <h3 className="m-0 mb-4 text-[1rem] font-semibold leading-[1.4] text-[#4fd1c7] md:text-[1.3125rem]">
                {item.title}
              </h3>
              <div className="rapier-prose text-rapier-whitish">
                <RichText nodes={item.description} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
