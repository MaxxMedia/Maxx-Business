'use client';

import Link from 'next/link';
import { type ReactNode, useEffect, useRef } from 'react';
import RichText from '@/components/RichText';
import type { AwardSlide, RichSlot } from '@/lib/block-types';

const LEVEL_COLOR_CLASS: Record<string, string> = {
  'color-bronze': 'text-[#b6681c]',
  'color-silver': 'text-[silver]',
  'color-gold': 'text-[gold]',
  'color-platinum': 'text-[#e5e4e2]',
};

export interface AwardsCarouselBlockProps {
  id?: string;
  backgroundColor?: string;
  headerContent?: RichSlot;
  headerChildren?: ReactNode;
  awards: AwardSlide[];
  cta?: { label: string; href: string };
}

export default function AwardsCarouselBlock({
  id,
  backgroundColor,
  headerContent,
  headerChildren,
  awards,
  cta,
}: AwardsCarouselBlockProps) {
  const swiperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = swiperRef.current;
    if (!el) return;
    let instance: { destroy: (d?: boolean, c?: boolean) => void } | null = null;
    let cancelled = false;

    import('swiper/bundle').then(({ default: Swiper }) => {
      if (cancelled || !el) return;
      const paginationEl = el.querySelector<HTMLElement>('.swiper-pagination');
      instance = new Swiper(el, {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 30,
        ...(paginationEl ? { pagination: { el: paginationEl, clickable: true } } : {}),
        breakpoints: {
          640: { slidesPerView: 2 },
          992: { slidesPerView: 4 },
          1400: { slidesPerView: 6 },
        },
      });
    });

    return () => {
      cancelled = true;
      instance?.destroy(true, true);
    };
  }, []);

  return (
    <section
      id={id}
      className="relative overflow-hidden py-12"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div className="w-full px-3">
        {(headerChildren || headerContent) && (
          <div className="mb-0 flex justify-center md:mb-12">
            <div className="w-full lg:w-2/3">
              {headerChildren ?? <RichText nodes={headerContent} />}
            </div>
          </div>
        )}

        <div ref={swiperRef} className="swiper w-full">
          <div className="swiper-wrapper !items-stretch">
            {awards.map((award, idx) => {
              const colorTw = LEVEL_COLOR_CLASS[award.colorClass] || 'text-rapier-whitish';
              return (
                <div
                  key={idx}
                  className="swiper-slide !flex !h-auto flex-col items-center px-4 py-8 text-center opacity-100 transition-opacity duration-300"
                >
                  <h3
                    className={`heading-4 mb-4 flex min-h-[calc(80px+0.5rem+2.4em)] w-full flex-col items-center font-bold uppercase tracking-[1px] ${colorTw}`}
                  >
                    <span
                      className="mx-auto mb-2 block h-[80px] w-[80px] shrink-0 bg-current [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] [-webkit-mask-position:center] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:contain]"
                      style={{
                        WebkitMaskImage: `url('${award.iconUrl}')`,
                        maskImage: `url('${award.iconUrl}')`,
                      }}
                      aria-hidden="true"
                    />
                    <span>{award.level}</span>
                  </h3>
                  <p className="mb-0">
                    {award.title && (
                      <>
                        <strong>{award.title}</strong>
                        {award.subtitle ? <br /> : null}
                      </>
                    )}
                    {award.subtitle || ''}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {cta && (
          <div className="mt-2 flex justify-center">
            <Link
              href={cta.href}
              className="inline-block rounded-full border border-white px-6 py-[0.375rem] text-center text-[1.1875rem] text-white no-underline transition-colors hover:bg-white hover:text-black lg:px-8"
            >
              {cta.label}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
