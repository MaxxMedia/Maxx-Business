'use client';

import { useEffect, useRef, useState } from 'react';
import RichText from '@/components/RichText';
import type { RichSlot } from '@/lib/block-types';

export interface StackedCardPanel {
  title: string;
  imageSrc?: string;
  imageAlt?: string;
  imageWidth?: string;
  imageHeight?: string;
  imageSrcSet?: string;
  imageSizes?: string;
  content: RichSlot;
}

export interface StackedCardsBlockProps {
  id?: string;
  backgroundColor?: string;
  panels: StackedCardPanel[];
}

export default function StackedCardsBlock({
  id,
  backgroundColor,
  panels,
}: StackedCardsBlockProps) {
  const rootRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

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
        const navEl = root.querySelector<HTMLElement>('.sc-nav');
        const panelEls = root.querySelectorAll<HTMLElement>('.sc-panel');
        if (!navEl || !panelEls.length) return;

        const mm = gsap.matchMedia();
        mm.add('(min-width: 991px)', () => {
          ScrollTrigger.create({
            trigger: root.querySelector('.sc-wrapper') || root,
            start: 'top 100px',
            end: () => `bottom ${navEl.offsetHeight + 130}px`,
            pin: navEl,
            pinSpacing: false,
            invalidateOnRefresh: true,
          });
          panelEls.forEach((panel, i) => {
            ScrollTrigger.create({
              trigger: panel,
              start: 'top center',
              end: 'bottom center',
              onToggle: (self) => {
                if (self.isActive) setActiveIndex(i);
              },
              fastScrollEnd: true,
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

  const handleNavClick = (idx: number) => {
    setActiveIndex(idx);
    const target = rootRef.current?.querySelector(`[data-panel="${idx}"]`);
    const smoother = (
      window as unknown as {
        smoother?: { scrollTo: (t: Element, s: boolean, p: string) => void };
      }
    ).smoother;
    if (target) {
      if (smoother) {
        smoother.scrollTo(target, true, 'top 100px');
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      ref={rootRef}
      id={id}
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div className="site-container py-8 md:py-20">
        <div className="sc-wrapper grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <ul className="sc-nav relative z-[100] m-0 flex list-none flex-col p-0">
              {panels.map((panel, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li
                    key={idx}
                    onClick={() => handleNavClick(idx)}
                    className="relative cursor-pointer p-0 transition-all duration-300"
                  >
                    <h3
                      className={`mb-3 text-[1.5rem] font-semibold leading-[1.2] transition-colors duration-300 ${
                        isActive ? 'text-rapier-warm-yellow' : 'text-rapier-light-pink hover:text-white'
                      }`}
                    >
                      {panel.title}
                    </h3>
                    <div
                      className={`mb-6 h-px w-full transition-all duration-300 ${
                        isActive ? 'h-[2px] bg-rapier-warm-yellow' : 'bg-white/10'
                      }`}
                    />
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-8">
            <div className="relative h-auto w-full overflow-visible">
              {panels.map((panel, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={idx}
                    data-panel={idx}
                    className="sc-panel relative mb-12 flex w-full flex-col bg-rapier-primary last:mb-0"
                  >
                    <div className="flex h-auto flex-col">
                      {panel.imageSrc && (
                        <div
                          className={`border-l-2 transition-colors ${
                            isActive ? 'border-rapier-warm-yellow' : 'border-transparent'
                          }`}
                        >
                          <img
                            src={panel.imageSrc}
                            alt={panel.imageAlt ?? ''}
                            width={panel.imageWidth}
                            height={panel.imageHeight}
                            srcSet={panel.imageSrcSet}
                            sizes={panel.imageSizes}
                            loading="lazy"
                            decoding="async"
                            className="block h-auto max-h-[450px] w-full rounded-md object-cover"
                          />
                        </div>
                      )}
                      <div
                        className={`border-l-2 bg-rapier-secondary px-6 py-4 text-[1.1rem] leading-[1.6] text-rapier-whitish transition-colors lg:max-h-[30vh] lg:overflow-y-auto ${
                          isActive ? 'border-rapier-warm-yellow' : 'border-transparent'
                        }`}
                      >
                        <div className="rapier-prose">
                          <RichText nodes={panel.content} />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
