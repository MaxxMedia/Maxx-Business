import type { ReactNode } from 'react';
import RichText from '@/components/RichText';
import type { RichSlot } from '@/lib/block-types';

export interface GlobalNetworkBlockProps {
  id?: string;
  backgroundColor?: string;
  content?: RichSlot;
  children?: ReactNode;
  mapImageSrc: string;
  mapImageAlt: string;
}

export default function GlobalNetworkBlock({
  id,
  backgroundColor,
  content,
  children,
  mapImageSrc,
  mapImageAlt,
}: GlobalNetworkBlockProps) {
  return (
    <section
      id={id}
      className="overflow-hidden text-rapier-whitish min-[2070px]:overflow-visible"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div className="site-container">
        <div className="grid min-h-0 grid-cols-1 gap-8 lg:grid-cols-12 min-[2070px]:min-h-[500px] min-[2070px]:overflow-visible">
          <div className="relative z-[2] flex items-center lg:col-span-5">
            <div className="box-border max-w-full break-words rapier-prose [&_a]:text-rapier-warm-yellow [&_a]:underline [&_a]:transition-opacity [&_a:hover]:opacity-85 [&_h1]:mb-[1.2rem] [&_h2]:mb-[1.2rem] [&_h3]:mb-[1.2rem] md:[&_h2]:whitespace-nowrap">
              {content ? <RichText nodes={content} /> : children}
            </div>
          </div>

          <div className="relative flex min-h-[280px] items-center justify-center lg:col-span-7 min-[2070px]:min-h-full min-[2070px]:overflow-visible">
            <img
              src={mapImageSrc}
              alt={mapImageAlt}
              loading="lazy"
              decoding="async"
              className="block w-full object-cover object-center lg:w-auto lg:min-w-[1000px] min-[2070px]:h-full min-[2070px]:min-h-full min-[2070px]:min-w-0 min-[2070px]:object-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
