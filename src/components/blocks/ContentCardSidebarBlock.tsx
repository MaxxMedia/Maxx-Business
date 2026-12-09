'use client';

import { useEffect, useRef } from 'react';
import RichText from '@/components/RichText';
import type { RichSlot } from '@/lib/block-types';

export interface ContentCardSidebarBlockProps {
  id?: string;
  backgroundColor?: string;
  mainContent: RichSlot;
  sidebarContent: RichSlot;
}

export default function ContentCardSidebarBlock({
  id,
  backgroundColor,
  mainContent,
  sidebarContent,
}: ContentCardSidebarBlockProps) {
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
        const card = root.querySelector('.ccs-card');
        const sidebar = root.querySelector('.ccs-sidebar');
        if (!card && !sidebar) return;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root, start: 'top 75%', once: true },
        });
        if (card) tl.fromTo(card, { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, 0);
        if (sidebar) {
          tl.fromTo(
            sidebar,
            { x: 24, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.7, ease: 'power2.out' },
            card ? '-=0.6' : 0
          );
        }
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
      className="relative w-full max-w-[100vw] overflow-visible bg-rapier-secondary"
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-2">
          <div className="ccs-card relative z-[2] mt-0 mb-auto translate-y-[120px] self-start rounded-2xl bg-rapier-secondary px-5 py-6 opacity-0 md:-mt-20 md:px-6 md:py-8 lg:-mt-28 lg:px-8 lg:py-14">
            <div className="rapier-prose [&_h1]:mb-6 [&_h2]:mb-6 [&_h3]:mb-6 [&_h4]:mb-6 [&_h4]:text-[clamp(1.25rem,3vw,1.85625rem)] [&_p]:mb-3 [&_p]:leading-[1.6] [&_p:last-child]:mb-0">
              <RichText nodes={mainContent} />
            </div>
          </div>

          <div className="ccs-sidebar translate-x-6 self-end px-4 py-14 text-white opacity-0 md:px-0 md:pl-8">
            <div className="rapier-prose [&_a]:font-medium [&_a]:text-rapier-light-white [&_a]:underline [&_h4]:mb-6 [&_h4]:text-[clamp(1.25rem,3vw,1.85625rem)] [&_p]:mb-3 [&_p]:leading-[1.6] [&_p:last-child]:mb-0">
              <RichText nodes={sidebarContent} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
