'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

type MegaMenuKey = 'what-we-do' | 'who-we-are' | null;

const WHAT_WE_DO_LINKS = [
  { href: '/what-we-do', label: 'All' },
  { href: '/our-work/conferences', label: 'Conferences' },
  { href: '/our-work/professional-exhibition-organisers', label: 'Exhibitions' },
  { href: '/our-work/events', label: 'Events' },
  { href: '/our-work/integrated-live-experiences', label: 'Integrated Live Experiences' },
  { href: '/our-work/sponsorship-activation', label: 'Sponsorship & Activations' },
];

const WHO_WE_ARE_LINKS = [
  { href: '/work-with-us', label: 'Work for us' },
  { href: '/our-approach', label: 'Our approach' },
  { href: '/our-awards', label: 'Our awards' },
  { href: '/sustainability', label: 'Sustainability' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [activeMegaMenu, setActiveMegaMenu] = useState<MegaMenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<MegaMenuKey>(null);

  useEffect(() => {
    setActiveMegaMenu(null);
    setMobileOpen(false);
    setMobileAccordion(null);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('mega-menu-open', activeMegaMenu !== null);
    return () => {
      document.body.classList.remove('mega-menu-open');
    };
  }, [activeMegaMenu]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMegaMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMegaMenu(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const scrollToFooter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setActiveMegaMenu(null);
    setMobileOpen(false);
    const footer = document.getElementById('main-footer');
    if (footer) {
      const smoother = (
        window as unknown as {
          smoother?: { scrollTo: (t: Element, s: boolean, p: string) => void };
        }
      ).smoother;
      if (smoother) {
        smoother.scrollTo(footer, true, 'top top');
      } else {
        footer.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const toggleMegaMenu = (key: Exclude<MegaMenuKey, null>) => {
    setActiveMegaMenu((prev) => (prev === key ? null : key));
  };

  const toggleMobileAccordion = (key: Exclude<MegaMenuKey, null>) => {
    setMobileAccordion((prev) => (prev === key ? null : key));
  };

  return (
    <>
      {activeMegaMenu !== null && (
        <div
          className="fixed inset-0 z-[1018] hidden h-screen w-screen bg-rapier-primary/50 transition-opacity duration-150 xl:block"
          onClick={() => setActiveMegaMenu(null)}
          aria-hidden="true"
        />
      )}

      <header ref={headerRef} id="main-header" className="fixed inset-x-0 top-0 z-[1030]">
        <div className="relative bg-rapier-primary">
          <div className="site-container-xl">
            <nav className="relative flex flex-wrap items-center justify-between py-[1.313rem] xl:flex-nowrap xl:py-0">
              <Link
                className="my-0 mr-4 inline-block whitespace-nowrap pl-2 xl:my-[1.313rem] xl:py-0 xl:pl-0"
                href="/"
              >
                <img
                  src="/wp-content/themes/rapier-theme/assets/img/logos/rapiergroup.svg"
                  alt="Rapiergroup"
                  width={200}
                  height={35}
                  className="h-auto max-w-full"
                  fetchPriority="low"
                  loading="lazy"
                  decoding="async"
                />
              </Link>

              <button
                className="flex cursor-pointer items-center justify-center border-0 bg-transparent py-2 pr-2 text-white shadow-none focus:outline-none xl:hidden"
                type="button"
                aria-controls="main-navigation"
                aria-expanded={mobileOpen}
                aria-label="Toggle navigation menu"
                onClick={() => setMobileOpen((prev) => !prev)}
              >
                <span className="relative block h-6 w-5" aria-hidden="true">
                  <span
                    className={`absolute left-0 top-1/2 block h-[0.188rem] w-5 -translate-y-1/2 rounded bg-white transition-colors duration-200 ${
                      mobileOpen ? 'bg-transparent' : ''
                    }`}
                  />
                  <span
                    className={`absolute left-0 block h-[0.188rem] w-5 rounded bg-white transition-all duration-300 ${
                      mobileOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-1'
                    }`}
                  />
                  <span
                    className={`absolute left-0 block h-[0.188rem] w-5 rounded bg-white transition-all duration-300 ${
                      mobileOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-1'
                    }`}
                  />
                </span>
              </button>

              {/* Desktop Navigation */}
              <div className="hidden flex-1 items-center justify-end xl:flex">
                <div className="flex items-center">
                  <button
                    type="button"
                    aria-expanded={activeMegaMenu === 'what-we-do'}
                    aria-controls="what-we-do-0-menu"
                    onClick={() => toggleMegaMenu('what-we-do')}
                    className="cursor-pointer border-0 bg-transparent px-6 py-[1.313rem] font-light text-white no-underline transition-colors hover:text-white/80 focus:outline-none"
                  >
                    What we do
                  </button>

                  <Link
                    href="/our-work"
                    className="px-6 py-[1.313rem] font-light text-white no-underline transition-colors hover:text-white/80"
                  >
                    Our work
                  </Link>

                  <button
                    type="button"
                    aria-expanded={activeMegaMenu === 'who-we-are'}
                    aria-controls="who-we-are-2-menu"
                    onClick={() => toggleMegaMenu('who-we-are')}
                    className="cursor-pointer border-0 bg-transparent px-6 py-[1.313rem] font-light text-white no-underline transition-colors hover:text-white/80 focus:outline-none"
                  >
                    Who we are
                  </button>

                  <Link
                    href="/news"
                    className="px-6 py-[1.313rem] font-light text-white no-underline transition-colors hover:text-white/80"
                  >
                    News
                  </Link>

                  <a
                    href="#main-footer"
                    onClick={scrollToFooter}
                    className="ml-6 inline-block rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-6 py-[0.65rem] text-center font-light text-white no-underline transition-opacity hover:opacity-90"
                  >
                    Contact
                  </a>
                </div>
              </div>

              {/* Mobile Navigation Drawer */}
              {mobileOpen && (
                <div id="main-navigation" className="w-full basis-full pt-6 xl:hidden">
                  <div className="flex max-h-[75vh] flex-col overflow-y-auto pb-4">
                    <div className="mb-4 bg-rapier-primary">
                      <button
                        type="button"
                        aria-expanded={mobileAccordion === 'what-we-do'}
                        onClick={() => toggleMobileAccordion('what-we-do')}
                        className="flex w-full cursor-pointer items-center justify-between border-0 bg-transparent py-1 pr-2 font-light text-white focus:outline-none"
                      >
                        <span>What we do</span>
                        <svg
                          className={`h-4 w-4 transition-transform duration-200 ${
                            mobileAccordion === 'what-we-do' ? 'rotate-180' : ''
                          }`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </button>
                      {mobileAccordion === 'what-we-do' && (
                        <div className="px-3 pt-4">
                          {WHAT_WE_DO_LINKS.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setMobileOpen(false)}
                              className="mb-3 block font-medium text-white/90 no-underline hover:text-white"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mb-4 bg-rapier-primary">
                      <Link
                        href="/our-work"
                        onClick={() => setMobileOpen(false)}
                        className="block py-1 font-light text-white no-underline hover:text-white/80"
                      >
                        Our work
                      </Link>
                    </div>

                    <div className="mb-4 bg-rapier-primary">
                      <button
                        type="button"
                        aria-expanded={mobileAccordion === 'who-we-are'}
                        onClick={() => toggleMobileAccordion('who-we-are')}
                        className="flex w-full cursor-pointer items-center justify-between border-0 bg-transparent py-1 pr-2 font-light text-white focus:outline-none"
                      >
                        <span>Who we are</span>
                        <svg
                          className={`h-4 w-4 transition-transform duration-200 ${
                            mobileAccordion === 'who-we-are' ? 'rotate-180' : ''
                          }`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </button>
                      {mobileAccordion === 'who-we-are' && (
                        <div className="px-3 pt-4">
                          {WHO_WE_ARE_LINKS.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setMobileOpen(false)}
                              className="mb-3 block font-medium text-white/90 no-underline hover:text-white"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mb-4 bg-rapier-primary">
                      <Link
                        href="/news"
                        onClick={() => setMobileOpen(false)}
                        className="block py-1 font-light text-white no-underline hover:text-white/80"
                      >
                        News
                      </Link>
                    </div>

                    <div className="pt-2">
                      <a
                        href="#main-footer"
                        onClick={scrollToFooter}
                        className="inline-block rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-6 py-[0.65rem] text-center font-light text-white no-underline"
                      >
                        Contact
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </nav>
          </div>

          {/* Desktop Mega Menu Panels */}
          {activeMegaMenu === 'what-we-do' && (
            <div
              id="what-we-do-0-menu"
              className="absolute left-0 top-full z-[1019] hidden max-h-[calc(100vh-6.25rem)] w-full overflow-y-auto bg-rapier-secondary xl:block"
            >
              <div className="site-container">
                <div className="flex flex-wrap items-center justify-end gap-x-16 gap-y-2 py-1">
                  {WHAT_WE_DO_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setActiveMegaMenu(null)}
                      className="inline-block py-3 text-[1.125rem] font-semibold text-rapier-whitish no-underline transition-colors hover:text-rapier-whitish/90"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeMegaMenu === 'who-we-are' && (
            <div
              id="who-we-are-2-menu"
              className="absolute left-0 top-full z-[1019] hidden max-h-[calc(100vh-6.25rem)] w-full overflow-y-auto bg-rapier-secondary xl:block"
            >
              <div className="site-container">
                <div className="flex flex-wrap items-center justify-end gap-x-16 gap-y-2 py-1">
                  {WHO_WE_ARE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setActiveMegaMenu(null)}
                      className="inline-block py-3 text-[1.125rem] font-semibold text-rapier-whitish no-underline transition-colors hover:text-rapier-whitish/90"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
