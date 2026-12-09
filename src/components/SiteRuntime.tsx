'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function SiteRuntime() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const ac = new AbortController();
    let gsapCtx: { revert: () => void } | null = null;
    let smootherInstance: import('gsap/ScrollSmoother').ScrollSmoother | null = null;

    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    // Intercept internal links inside <main> for smooth SPA navigation & hash scrolling
    const mainEl = document.querySelector('main');
    if (mainEl) {
      mainEl.addEventListener(
        'click',
        (e) => {
          const anchor = (e.target as HTMLElement | null)?.closest('a');
          if (!anchor) return;
          const href = anchor.getAttribute('href');
          if (!href) return;
          if (
            anchor.target === '_blank' ||
            href.startsWith('http://') ||
            href.startsWith('https://') ||
            href.startsWith('mailto:') ||
            href.startsWith('tel:') ||
            href.endsWith('.pdf')
          ) {
            return;
          }
          if (href.startsWith('#')) {
            const target = document.querySelector(href);
            if (target) {
              e.preventDefault();
              if (smootherInstance) {
                smootherInstance.scrollTo(target, true, 'top top');
              } else {
                target.scrollIntoView({ behavior: 'smooth' });
              }
            }
            return;
          }
          if (href.startsWith('/')) {
            e.preventDefault();
            router.push(href);
          }
        },
        { signal: ac.signal }
      );
    }

    // Initialize GSAP ScrollSmoother + ScrollTrigger parallax effects
    Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
      import('gsap/ScrollSmoother'),
      import('gsap/ScrollToPlugin'),
    ]).then(([gsapMod, stMod, ssMod, sToMod]) => {
      if (ac.signal.aborted) return;

      const gsap = gsapMod.gsap || gsapMod.default;
      const { ScrollTrigger } = stMod;
      const { ScrollSmoother } = ssMod;
      const { ScrollToPlugin } = sToMod;

      gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);

      const prevSmoother = ScrollSmoother.get();
      if (prevSmoother) prevSmoother.kill();

      gsapCtx = gsap.context(() => {
        const wrapper = document.querySelector('#smooth-wrapper');
        const content = document.querySelector('#smooth-content');
        if (wrapper && content) {
          smootherInstance = ScrollSmoother.create({
            wrapper: '#smooth-wrapper',
            content: '#smooth-content',
            smooth: 1.35,
            effects: true,
            smoothTouch: 0.1,
            ignoreMobileResize: true,
          });
          (window as unknown as { smoother?: unknown }).smoother = smootherInstance;

          if (window.location.hash) {
            const hashTarget = document.querySelector(window.location.hash);
            if (hashTarget && smootherInstance) {
              gsap.delayedCall(0.1, () => {
                smootherInstance?.scrollTo(hashTarget, true, 'top top');
              });
            }
          }
        }

        ScrollTrigger.refresh(true);
      });
    });

    return () => {
      ac.abort();
      gsapCtx?.revert();
      if (smootherInstance) {
        smootherInstance.kill();
      }
    };
  }, [pathname, router]);

  return null;
}
