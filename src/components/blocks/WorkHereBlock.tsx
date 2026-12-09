'use client';

import { useEffect, useRef } from 'react';
import RichText from '@/components/RichText';
import type { RichSlot } from '@/lib/block-types';

export interface WorkHereCardItem {
  slideDirection: 'left' | 'right';
  photoSrc: string;
  photoAlt: string;
  quote: RichSlot;
  name: string;
  role: string;
}

export interface WorkHereBlockProps {
  id?: string;
  backgroundColor?: string;
  heading: string;
  intro: RichSlot;
  bottom?: RichSlot;
  cards: WorkHereCardItem[];
}

export default function WorkHereBlock({
  id,
  backgroundColor,
  heading,
  intro,
  bottom,
  cards,
}: WorkHereBlockProps) {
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
        const cardEls = root.querySelectorAll<HTMLElement>('.wh-card[data-slide]');
        if (!cardEls.length) return;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root, start: 'top 80%', once: true },
        });
        cardEls.forEach((card) => {
          const dir = card.getAttribute('data-slide');
          const xFrom = dir === 'left' ? -80 : 80;
          tl.fromTo(
            card,
            { opacity: 0, x: xFrom },
            { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' },
            dir === 'left' ? 0 : 0.15
          );
        });
      }, root);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  const renderCard = (card: WorkHereCardItem, idx: number) => {
    const isLeft = card.slideDirection === 'left';
    return (
      <div
        key={idx}
        data-slide={card.slideDirection}
        className={`wh-card rounded-xl border border-white/15 bg-rapier-primary/60 p-4 opacity-0 shadow-[0_4px_20px_rgba(0,0,0,0.2)] lg:p-5 ${
          isLeft ? 'ml-0 lg:-ml-14' : 'mx-0 lg:-mr-14'
        }`}
      >
        <div className="flex h-auto flex-col items-start gap-4 md:h-full md:flex-row md:items-stretch md:gap-0">
          <div className="mx-auto h-[100px] w-[100px] shrink-0 overflow-hidden rounded-full md:m-0 md:mr-5 md:h-full md:min-h-[170px] md:w-[210px] md:rounded-lg">
            <img
              src={card.photoSrc}
              alt={card.photoAlt}
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-cover object-top"
            />
          </div>
          <div className="flex w-full min-w-0 flex-1 flex-col justify-start">
            <div className="mb-3 text-white/90">
              <RichText nodes={card.quote} />
            </div>
            <div className="mt-auto">
              <div className="mb-2 h-[2px] w-8 rounded-[1px] bg-rapier-warm-yellow md:w-9" />
              <div className="mb-[0.15rem] font-semibold uppercase text-rapier-warm-yellow">
                {card.name}
              </div>
              <div className="text-white/70">{card.role}</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      ref={rootRef}
      id={id}
      className="relative overflow-visible py-8 md:py-10 lg:py-12"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div className="site-container overflow-visible py-8 md:py-20">
        <h2 className="mb-5 text-[clamp(1.5rem,5vw,2.5rem)] font-bold leading-[1.2] text-rapier-warm-yellow md:mb-6 lg:mb-8">
          {heading}
        </h2>

        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-8">
          <div className="flex flex-col gap-5 md:gap-8">
            <div className="max-w-full text-white/85 [&_p]:mb-3 [&_p:last-child]:mb-0">
              <RichText nodes={intro} />
            </div>
            {cards[0] && renderCard(cards[0], 0)}
          </div>

          <div className="flex flex-col gap-5 md:gap-6">
            {cards.slice(1).map((c, i) => renderCard(c, i + 1))}
            {bottom && (!Array.isArray(bottom) || bottom.length > 0) && (
              <div className="text-white/85 [&_p]:mb-3 [&_p:last-child]:mb-0">
                <RichText nodes={bottom} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
