'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import type { TestimonialItem } from '@/lib/block-types';

export interface TestimonialBlockProps {
  id?: string;
  backgroundColor?: string;
  heading: string;
  testimonials: TestimonialItem[];
  viewAllLink?: { label: string; href: string };
}

export default function TestimonialBlock({
  id,
  backgroundColor,
  heading,
  testimonials,
  viewAllLink,
}: TestimonialBlockProps) {
  const swiperRef = useRef<HTMLDivElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = swiperRef.current;
    if (!el) return;
    let instance: { destroy: (d?: boolean, c?: boolean) => void } | null = null;
    let cancelled = false;

    import('swiper/bundle').then(({ default: Swiper }) => {
      if (cancelled || !el) return;
      instance = new Swiper(el, {
        loop: false,
        slidesPerView: 1,
        slidesPerGroup: 1,
        spaceBetween: 20,
        navigation: {
          nextEl: nextRef.current || undefined,
          prevEl: prevRef.current || undefined,
        },
        breakpoints: {
          1200: { slidesPerView: 2, slidesPerGroup: 1, spaceBetween: 24 },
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
      className="relative py-10 text-white md:py-16 lg:py-20 xl:py-[7.5rem]"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div className="site-container">
        {heading && (
          <h2 className="mb-8 text-[clamp(1.5rem,4vw,3.5rem)] font-bold leading-[1.2] text-rapier-gold md:mb-12 lg:mb-16">
            {heading}
          </h2>
        )}

        <div className="relative">
          <div ref={swiperRef} className="swiper overflow-hidden">
            <div className="swiper-wrapper flex items-stretch">
              {testimonials.map((item, idx) => (
                <div key={idx} className="swiper-slide !h-auto shrink-0">
                  <div className="flex h-full flex-col overflow-hidden rounded-[20px] bg-rapier-primary/30 pt-6 md:min-h-[380px] md:flex-row md:items-stretch md:pt-0">
                    <div className="relative mx-auto h-[110px] w-[110px] shrink-0 overflow-hidden rounded-full sm:h-[130px] sm:w-[130px] md:mx-0 md:h-auto md:min-h-[380px] md:w-[240px] md:rounded-none lg:w-[270px]">
                      <Image
                        src={item.photoSrc}
                        alt={item.photoAlt}
                        fill
                        sizes="(max-width: 767px) 130px, 270px"
                        className="object-cover object-top"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-between p-6 text-center md:p-7 md:text-left lg:p-8">
                      <blockquote className="m-0 mb-6 text-[clamp(1.0625rem,1.02rem+0.35vw,1.25rem)] leading-[1.6] text-white">
                        <p className="mb-0">{item.quote}</p>
                      </blockquote>

                      <div className="mt-auto">
                        <div className="mx-auto mb-4 h-[3px] w-12 rounded-[2px] bg-rapier-gold md:mx-0 md:w-[60px]" />
                        <div className="mb-2 text-[0.9375rem] font-bold uppercase text-rapier-gold md:text-[1rem]">
                          {item.clientName}
                        </div>
                        {(item.clientTitle || item.clientCompany) && (
                          <div className="mt-1 text-[0.9375rem] text-white md:text-[1rem]">
                            {item.clientTitle && <span>{item.clientTitle}</span>}
                            {item.clientTitle && item.clientCompany && <span> · </span>}
                            {item.clientCompany && <span>{item.clientCompany}</span>}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between md:mt-12">
            <div className="flex items-center justify-center gap-2 sm:justify-start">
              <button
                ref={prevRef}
                type="button"
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-white/40 transition-colors duration-200 hover:text-rapier-gold disabled:cursor-default disabled:opacity-35"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                ref={nextRef}
                type="button"
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-rapier-gold transition-colors duration-200 hover:text-[#fdd054] disabled:cursor-default disabled:opacity-35"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>

            {viewAllLink && (
              <div className="text-center sm:ml-auto sm:text-right">
                <Link
                  href={viewAllLink.href}
                  className="text-rapier-warm-yellow no-underline transition-opacity duration-300 hover:opacity-80"
                >
                  {viewAllLink.label}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
