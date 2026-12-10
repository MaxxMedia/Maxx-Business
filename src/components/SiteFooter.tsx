'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function SiteFooter() {
  const pathname = usePathname();
  const variant = pathname === '/sustainability' ? 'sustainability' : 'default';
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const smoother = (
      window as unknown as {
        smoother?: { scrollTo: (t: number, s: boolean) => void };
      }
    ).smoother;
    if (smoother) {
      smoother.scrollTo(0, true);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const introContent =
    variant === 'sustainability' ? (
      <>
        <h2 className="mb-8 text-[clamp(1.75rem,6vw,3.5rem)] font-bold text-white">
          Are you a supplier or event professional?
        </h2>
        <div className="mb-12 text-white">
          <p>
            We’re always on the lookout for new and innovative solutions to reinvent corporate events for a more
            sustainable future.
          </p>
          <p>Get in touch with us and we’ll let you know if we have a project we think you could be perfect for.</p>
        </div>
      </>
    ) : (
      <>
        <h2 className="mb-8 text-[clamp(1.75rem,6vw,3.5rem)] font-bold text-white">Contact us</h2>
        <div className="mb-12 text-white">
          <p>
            <span>
              We deliver and manage award-winning conferences, events and exhibits across the globe. If you have an
              upcoming brief or RFP you would like to share or discuss, it would be great to hear from you!
            </span>
          </p>
        </div>
      </>
    );

  return (
    <footer className="relative bg-rapier-primary" id="main-footer">
      <div className="site-container relative py-4 lg:pt-[6.063rem]">
        <div className="absolute right-[15px] -top-[25px] z-[100] md:right-[30px]">
          <a
            href="#top"
            id="back-to-top"
            onClick={handleBackToTop}
            className={`flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] text-white no-underline shadow-[0_4px_10px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_6px_15px_rgba(0,0,0,0.4)] ${
              showBackToTop ? 'visible opacity-100' : 'invisible opacity-0'
            }`}
            aria-label="Back to top"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M18 15l-6-6-6 6" />
            </svg>
          </a>
        </div>

        <div className="w-full scroll-mt-[100px] text-white" id="footer-contact">
          <div className="grid grid-cols-1 items-start gap-8 pb-8 lg:grid-cols-2">
            <div className="lg:hidden">{introContent}</div>

            <div className="order-2 mb-12 lg:order-1 lg:mb-0">
              <div className="hidden lg:block">{introContent}</div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="mb-8 md:mb-0">
                  <Link href="/" className="mb-4 inline-block" aria-label="MAXX home">
                    <img
                      src="/images/maxx-logo.png"
                      alt="MAXX"
                      width={2106}
                      height={747}
                      className="h-10 w-auto max-w-full object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>
                  <address className="mb-0 font-light not-italic leading-[1.8] opacity-80">
                    <p>
                      The Old Barn
                      <br />
                      Unit 1, Hillside Farm
                      <br />
                      Pepper Hill
                      <br />
                      Great Amwell
                      <br />
                      Hertfordshire
                      <br />
                      SG12 9FX
                      <br />
                      United Kingdom
                    </p>
                    <p>
                      <strong>what3words address:</strong>{' '}
                      <a
                        className="text-white no-underline hover:underline"
                        href="https://what3words.com/hype.funded.fuel"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        ///hype.funded.fuel
                      </a>
                    </p>
                  </address>
                </div>

                <div>
                  <div className="mb-4">
                    <h3 className="mb-4 text-[clamp(1.125rem,2.5vw,1.8125rem)] font-semibold">Call us</h3>
                    <p className="mb-0">
                      <a
                        href="tel:+44(0)1920 885100"
                        className="text-white no-underline opacity-80 transition-opacity duration-300 hover:opacity-100"
                      >
                        +44(0)1920 885100
                      </a>
                    </p>
                  </div>

                  <div className="mb-4">
                    <h3 className="mb-4 text-[clamp(1.125rem,2.5vw,1.8125rem)] font-semibold">Email us</h3>
                    <p className="mb-0">
                      <strong>New business</strong>
                    </p>
                    <p className="mb-0">
                      <a
                        href="mailto:newbusiness@rapiergroup.com"
                        className="text-white no-underline opacity-80 transition-opacity duration-300 hover:opacity-100"
                      >
                        newbusiness@rapiergroup.com
                      </a>
                    </p>
                    <p className="mb-0">
                      <strong>General enquiries</strong>
                    </p>
                    <p className="mb-0">
                      <a
                        href="mailto:enquiries@rapiergroup.com"
                        className="text-white no-underline opacity-80 transition-opacity duration-300 hover:opacity-100"
                      >
                        enquiries@rapiergroup.com
                      </a>
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-4 text-[clamp(1.125rem,2.5vw,1.8125rem)] font-semibold">
                      Let&apos;s get social!
                    </h3>
                    <div className="flex gap-4">
                      <a
                        href="https://www.instagram.com/rapiergroup"
                        className="text-white opacity-80 transition-all duration-300 hover:-translate-y-[3px] hover:opacity-100"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                      >
                        <img
                          src="/wp-content/themes/rapier-theme/assets/img/logos/Instagram.svg"
                          alt="Instagram"
                          loading="lazy"
                          decoding="async"
                        />
                      </a>
                      <a
                        href="https://www.linkedin.com/company/rapiergroup/"
                        className="text-white opacity-80 transition-all duration-300 hover:-translate-y-[3px] hover:opacity-100"
                        rel="noopener noreferrer"
                        aria-label="Linkedin"
                      >
                        <img
                          src="/wp-content/themes/rapier-theme/assets/img/logos/linkedin.svg"
                          alt="Linkedin"
                          loading="lazy"
                          decoding="async"
                        />
                      </a>
                    </div>
                  </div>

                  <div className="relative z-[1] mt-6 flex flex-row items-center justify-start gap-4 lg:absolute lg:right-[calc(50%-47vw-1rem)] lg:top-[60%] lg:mt-0 lg:flex-col lg:items-start lg:gap-2">
                    <a
                      href="https://registry.blockmarktech.com/certificates/785e37d2-465a-4f42-93e3-b780099baeba/?source=WEB"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative block leading-none"
                    >
                      <img
                        src="/wp-content/uploads/2026/05/cyber-essentials.png"
                        alt="Cyber essentials accredited"
                        className="block h-auto max-w-[80px] opacity-90 transition-opacity duration-300 group-hover:opacity-100 lg:max-w-[100px]"
                        loading="lazy"
                        decoding="async"
                      />
                    </a>
                    <a
                      href="https://registry.blockmarktech.com/certificates/785e37d2-465a-4f42-93e3-b780099baeba/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative ml-0 block leading-none lg:ml-[50px] min-[1471px]:ml-[100px]"
                    >
                      <img
                        src="/wp-content/uploads/2026/05/BM-White-Tooltip.png.png"
                        alt="Cyber essentials accredited Tooltip"
                        className="block h-auto max-w-[50px] opacity-90 transition-opacity duration-300 group-hover:opacity-100 lg:max-w-[60px]"
                        loading="lazy"
                        decoding="async"
                      />
                      <span
                        className="pointer-events-none invisible absolute bottom-[calc(100%+0.4rem)] -left-8 z-[2] min-w-32 translate-y-1 rounded bg-black px-2 py-[0.45rem] text-center text-[0.75rem] leading-[1.2] text-white opacity-0 transition-all duration-200 after:absolute after:left-1/2 after:top-full after:-ml-[5px] after:border-[5px] after:border-transparent after:border-t-black group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:visible group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                        aria-hidden="true"
                      >
                        Issued to Rapier Design Limited. Issued by The IASME Consortium Ltd. Click for more info.
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 md:pt-2 lg:order-2">
              <div className="contact-form-container flex-grow">
                <div
                  className="hs-form-html"
                  data-region="na1"
                  data-form-id="e7a1250c-1509-4ab0-b6b4-3ed549364f15"
                  data-portal-id="19610804"
                />
              </div>
            </div>
          </div>

          <div className="w-full border-t border-rapier-tertiary py-8 text-[19px] lg:px-12 lg:pt-12 lg:pb-8 2xl:px-24">
            <ul className="mb-8 flex list-none flex-wrap justify-center gap-6 p-0 text-center lg:gap-x-10">
              <li>
                <Link
                  href="/our-work/integrated-live-experiences"
                  className="text-rapier-whitish no-underline transition-colors duration-300 hover:text-rapier-quinary"
                >
                  Integrated Live Experiences
                </Link>
              </li>
              <li>
                <Link
                  href="/our-work/conferences"
                  className="text-rapier-whitish no-underline transition-colors duration-300 hover:text-rapier-quinary"
                >
                  Conferences
                </Link>
              </li>
              <li>
                <Link
                  href="/our-work/professional-exhibition-organisers"
                  className="text-rapier-whitish no-underline transition-colors duration-300 hover:text-rapier-quinary"
                >
                  Exhibitions
                </Link>
              </li>
              <li>
                <Link
                  href="/our-work/events"
                  className="text-rapier-whitish no-underline transition-colors duration-300 hover:text-rapier-quinary"
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  href="/our-work/sponsorship-activation"
                  className="text-rapier-whitish no-underline transition-colors duration-300 hover:text-rapier-quinary"
                >
                  Sponsorship &amp; Activations
                </Link>
              </li>
            </ul>

            <ul className="mb-0 flex list-none flex-wrap justify-center gap-6 p-0 text-center lg:gap-x-10">
              <li>
                <Link
                  href="/our-work/defence-and-aerospace"
                  className="text-rapier-whitish no-underline transition-colors duration-300 hover:text-rapier-quinary"
                >
                  Aerospace &amp; Defence
                </Link>
              </li>
              <li>
                <Link
                  href="/our-work/automotive"
                  className="text-rapier-whitish no-underline transition-colors duration-300 hover:text-rapier-quinary"
                >
                  Automotive
                </Link>
              </li>
              <li>
                <Link
                  href="/our-work/financial-services"
                  className="text-rapier-whitish no-underline transition-colors duration-300 hover:text-rapier-quinary"
                >
                  Financial Services
                </Link>
              </li>
              <li>
                <Link
                  href="/our-work/technology"
                  className="text-rapier-whitish no-underline transition-colors duration-300 hover:text-rapier-quinary"
                >
                  Technology
                </Link>
              </li>
              <li>
                <Link
                  href="/our-work/pharmaceutical"
                  className="text-rapier-whitish no-underline transition-colors duration-300 hover:text-rapier-quinary"
                >
                  Pharmaceutical &amp; Healthcare
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-rapier-secondary pt-4 text-[1rem]">
        <div className="site-container">
          <ul className="mb-0 flex list-none flex-col flex-wrap items-center justify-between gap-y-2 p-0 pb-4 text-center md:flex-row">
            <li className="w-full py-2 md:w-auto md:py-0 md:pr-[0.6rem]">
              <p className="mb-4 font-light text-[#b4b3b7] md:mb-0">&copy; Rapier Design Limited 2026</p>
            </li>
            <li className="w-full py-2 md:w-auto md:px-[0.6rem] md:py-0">
              <Link
                href="/careers"
                className="text-[#b4b3b7] no-underline transition-colors duration-300 hover:text-rapier-quinary"
              >
                Careers
              </Link>
            </li>
            <li className="w-full py-2 md:w-auto md:px-[0.6rem] md:py-0">
              <Link
                href="/news"
                className="text-[#b4b3b7] no-underline transition-colors duration-300 hover:text-rapier-quinary"
              >
                News
              </Link>
            </li>
            <li className="w-full py-2 md:w-auto md:px-[0.6rem] md:py-0">
              <Link
                href="/privacy-policy"
                rel="nofollow"
                className="text-[#b4b3b7] no-underline transition-colors duration-300 hover:text-rapier-quinary"
              >
                Privacy Statement
              </Link>
            </li>
            <li className="w-full py-2 md:w-auto md:px-[0.6rem] md:py-0">
              <Link
                href="/cookie-policy"
                rel="nofollow"
                className="text-[#b4b3b7] no-underline transition-colors duration-300 hover:text-rapier-quinary"
              >
                Cookie Policy
              </Link>
            </li>
            <li className="w-full py-2 md:w-auto md:px-[0.6rem] md:py-0">
              <Link
                href="/modern-slavery-statement"
                rel="nofollow"
                className="text-[#b4b3b7] no-underline transition-colors duration-300 hover:text-rapier-quinary"
              >
                Modern Slavery Statement
              </Link>
            </li>
            <li className="w-full py-2 md:w-auto md:px-[0.6rem] md:py-0">
              <Link
                href="/corporate-social-responsibility"
                rel="nofollow"
                className="text-[#b4b3b7] no-underline transition-colors duration-300 hover:text-rapier-quinary"
              >
                Corporate Social Responsibility
              </Link>
            </li>
            <li className="w-full py-2 md:w-auto md:px-[0.6rem] md:py-0">
              <Link
                href="/terms-and-conditions"
                rel="nofollow"
                className="text-[#b4b3b7] no-underline transition-colors duration-300 hover:text-rapier-quinary"
              >
                Terms and Conditions
              </Link>
            </li>
            <li className="w-full py-2 md:w-auto md:px-[0.6rem] md:py-0">
              <Link
                href="/admin"
                rel="nofollow"
                className="text-[#b4b3b7]/70 no-underline transition-colors duration-300 hover:text-rapier-quinary"
              >
                Admin
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
