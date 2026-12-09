'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import RichText from '@/components/RichText';
import type { RichSlot } from '@/lib/block-types';

export interface ScrollServiceCard {
  title: string;
  href: string;
  description: RichSlot;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth?: string;
  imageHeight?: string;
  imageSrcSet?: string;
  imageSizes?: string;
}

export interface ScrollAnimatedServicesProps {
  id?: string;
  backgroundColor?: string;
  heading: string;
  cards: ScrollServiceCard[];
}

export default function ScrollAnimatedServices({
  id,
  backgroundColor,
  heading,
  cards,
}: ScrollAnimatedServicesProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([gsapMod, stMod]) => {
      if (cancelled || !root) return;
      const gsap = gsapMod.gsap || gsapMod.default;
      const { ScrollTrigger } = stMod;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const mm = gsap.matchMedia();
        mm.add('(min-width: 991px)', () => {
          const cardEls = root.querySelectorAll<HTMLElement>('.sas-card');
          const containerEl = root.querySelector<HTMLElement>('.sas-container');
          if (!cardEls.length || !containerEl) return;
          const tl = gsap.timeline();
          cardEls.forEach((card, i) => {
            card.style.zIndex = String(i + 1);
            const offset = 80 + 80 * i;
            tl.to(card, {
              scrollTrigger: {
                trigger: card,
                pin: card,
                scrub: 1,
                start: `top ${offset}px`,
                end: 'bottom bottom',
                endTrigger: containerEl,
                pinSpacing: false,
                markers: false,
              },
            });
          });
        });
      }, root);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id={id}
      className="relative py-8 lg:p-0"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div className="site-container py-0 lg:pt-20">
        {heading && (
          <h2 className="mb-6 px-4 font-bold text-white sm:mb-8">{heading}</h2>
        )}

        <div className="sas-container relative border-t-0 p-0 lg:border-t lg:border-rapier-muted-border">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="sas-card group relative z-[1] mb-0 w-full translate-y-0 backface-hidden lg:mb-[120px] lg:translate-y-[30px] lg:will-change-transform"
            >
              <div className="w-full overflow-visible border-b border-white/10 bg-inherit px-5 py-6 transition-shadow duration-300 sm:p-8 lg:bg-rapier-secondary lg:px-0 lg:py-8 lg:group-hover:shadow-[0_8px_12px_rgba(0,0,0,0.2)]">
                <div className="flex flex-col-reverse items-start gap-6 md:flex-row-reverse md:items-start lg:gap-8">
                  <div className="w-full bg-rapier-secondary lg:w-7/12">
                    <div className="mb-4 lg:mb-16">
                      <h3 className="mb-3 text-[clamp(1.125rem,5vw,1.5rem)] font-semibold text-white lg:mb-6 lg:text-[2.319375rem]">
                        <Link href={card.href} className="text-white no-underline hover:text-white">
                          {card.title}
                        </Link>
                      </h3>
                    </div>

                    <div className="mb-4 max-w-full text-[0.9375rem] lg:mb-8 lg:max-w-[60ch] lg:text-[1.1875rem] [&_p]:mb-4 [&_p:last-child]:mb-0">
                      <RichText nodes={card.description} />
                    </div>

                    <Link
                      href={card.ctaHref}
                      className="inline-block rounded-full border border-white px-6 py-[0.375rem] text-center text-[1.1875rem] text-white no-underline transition-colors hover:bg-white hover:text-black"
                    >
                      {card.ctaLabel}
                    </Link>
                  </div>

                  <div className="mt-0 w-full overflow-hidden rounded-lg lg:w-5/12">
                    <img
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      width={card.imageWidth}
                      height={card.imageHeight}
                      srcSet={card.imageSrcSet}
                      sizes={card.imageSizes}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full rounded-lg object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
