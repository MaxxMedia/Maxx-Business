'use client';

import { useEffect, useRef } from 'react';
import type { ProcessStepItem } from '@/lib/block-types';

export interface ProcessStepsBlockProps {
  id?: string;
  backgroundColor?: string;
  steps: ProcessStepItem[];
}

export default function ProcessStepsBlock({
  id,
  backgroundColor,
  steps,
}: ProcessStepsBlockProps) {
  const swiperRef = useRef<HTMLDivElement>(null);
  const paginationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = swiperRef.current;
    const pag = paginationRef.current;
    if (!el) return;
    let instance: { destroy: (d?: boolean, c?: boolean) => void } | null = null;
    let cancelled = false;

    import('swiper/bundle').then(({ default: Swiper }) => {
      if (cancelled || !el) return;
      instance = new Swiper(el, {
        autoplay: { delay: 5000 },
        loop: false,
        slidesPerView: 1,
        spaceBetween: 20,
        ...(pag ? { pagination: { el: pag, clickable: true } } : {}),
        breakpoints: {
          576: { slidesPerView: 2 },
          992: { enabled: true, slidesPerView: 4 },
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
      className="overflow-hidden text-white"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div className="site-container py-20">
        <div ref={swiperRef} className="swiper">
          <div className="swiper-wrapper flex">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="swiper-slide group relative box-border !flex !h-auto flex-col pr-0"
              >
                <h3 className="mb-8 flex items-center gap-2 text-[1rem] font-bold uppercase tracking-[0.1em] text-white transition-colors duration-300 group-hover:text-rapier-gold">
                  <span className="opacity-80">{step.number}</span>
                  <span>{step.title}</span>
                </h3>
                <div className="relative mb-3 h-[2px] w-full bg-white/20 transition-colors duration-300 group-hover:bg-rapier-gold" />
                <div className="mb-[0.5625rem] flex h-[193px] items-center">
                  <img
                    src={step.iconSrc}
                    alt={step.iconAlt}
                    width={193}
                    height={193}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full w-auto mix-blend-lighten"
                  />
                </div>
                <div className="text-[0.9rem] leading-[1.6] opacity-90 transition-colors duration-300">
                  <ul className="m-0 list-none p-0">
                    {step.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="relative mb-2 pl-12 text-[1.3125rem] leading-[1.5] text-rapier-whitish before:absolute before:left-4 before:text-rapier-whitish before:content-['•']"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <div ref={paginationRef} className="swiper-pagination process-steps-pagination" />
        </div>
      </div>
    </section>
  );
}
