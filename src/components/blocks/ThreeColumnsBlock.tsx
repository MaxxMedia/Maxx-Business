import Image from 'next/image';
import RichText from '@/components/RichText';
import type { ThreeColumnsBlockProps } from '@/lib/block-types';

export default function ThreeColumnsBlock({
  id,
  backgroundColor,
  showDivider,
  backgroundImage,
  overlayOpacity,
  columns,
}: ThreeColumnsBlockProps) {
  return (
    <section
      id={id}
      className="relative overflow-hidden py-5"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      {backgroundImage && (
        <div className="absolute left-0 top-0 z-0 h-full w-full">
          <Image
            src={backgroundImage.src}
            alt={backgroundImage.alt ?? ''}
            fill
            sizes="100vw"
            className="object-cover"
          />
          {overlayOpacity !== undefined && (
            <div
              className="absolute left-0 top-0 h-full w-full bg-black"
              style={{ opacity: overlayOpacity }}
            />
          )}
        </div>
      )}

      <div className="site-container relative z-[1]">
        {showDivider && (
          <div className="mb-8 h-1 w-20 rounded-[2px] bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)]" />
        )}
        <div className="grid grid-cols-1 gap-x-6 md:grid-cols-3">
          {columns.map((col, idx) => (
            <div key={idx} className="relative z-[1] mb-[30px] md:mb-0">
              <div className="rapier-prose">
                <RichText nodes={col} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
