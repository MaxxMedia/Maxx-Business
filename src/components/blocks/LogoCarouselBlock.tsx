'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import type { LogoSlide } from '@/lib/block-types';

export interface LogoCarouselBlockProps {
  id?: string;
  topBorderWhite?: boolean;
  title?: string;
  logos: LogoSlide[];
}

export default function LogoCarouselBlock({
  id,
  topBorderWhite,
  title,
  logos,
}: LogoCarouselBlockProps) {
  const swiperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = swiperRef.current;
    if (!el) return;
    let instance: { destroy: (d?: boolean, c?: boolean) => void } | null = null;
    let cancelled = false;

    import('swiper/bundle').then(({ default: Swiper }) => {
      if (cancelled || !el) return;
      instance = new Swiper(el, {
        loop: true,
        speed: 5000,
        freeMode: true,
        slidesPerView: 2,
        spaceBetween: 30,
        autoplay: { delay: 0, disableOnInteraction: false },
        breakpoints: {
          640: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 6 },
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
      className={`relative overflow-hidden bg-rapier-primary py-[56px] ${
        topBorderWhite ? 'border-t border-rapier-muted-border' : ''
      }`}
    >
      <div className="w-full px-3">
        {title && (
          <div className="text-center">
            <h2 className="mb-[60px] text-[46.39px] font-bold tracking-[-0.5px] text-white">
              {title}
            </h2>
          </div>
        )}

        <div ref={swiperRef} className="logo-carousel-free swiper w-full py-5">
          <div className="swiper-wrapper items-center">
            {logos.map((logo, idx) => (
              <div
                key={idx}
                className="swiper-slide !flex !h-auto items-center justify-center opacity-70 transition-all duration-300 hover:opacity-100"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={150}
                  height={50}
                  className="h-auto max-h-[50px] w-auto max-w-[150px] object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
