import ContactForm from '@/components/ContactForm';

const ICON_RING_CLASS =
  'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] text-white shadow-[0_4px_14px_rgba(103,19,210,0.35)]';

const SOCIAL_BADGE_CLASS =
  'inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] text-white shadow-[0_4px_14px_rgba(103,19,210,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:border-rapier-warm-yellow hover:text-rapier-warm-yellow';

/** Main Contact Us page section combining office contact details and the ContactForm. */
export default function ContactPageView() {
  return (
    <section className="bg-rapier-primary py-16 text-white lg:py-24">
      <div className="site-container">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
          {/* Left: Company Contact Details */}
          <div className="rounded-2xl border border-white/12 bg-rapier-secondary p-7 shadow-[0_18px_46px_rgba(0,0,0,0.28)] md:p-9">
            <p className="mb-2 font-[Mulish,sans-serif] text-[0.875rem] font-semibold uppercase tracking-[0.14em] text-rapier-warm-yellow">
              Get in touch
            </p>
            <h2 className="mb-4 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white">
              Let&apos;s create meaningful connections together
            </h2>
            <p className="mb-8 text-[1rem] leading-[1.7] text-rapier-whitish">
              Looking to exhibit, sponsor, or partner with Maxx Business Media on exhibitions,
              conferences, and live experiences? Reach out directly or complete the enquiry form
              and our team will respond promptly.
            </p>

            <div className="space-y-6 border-t border-white/10 pt-6">
              <div className="flex items-start gap-4">
                <span className={ICON_RING_CLASS}>
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                    />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <h3 className="mb-1 text-sm font-semibold uppercase tracking-wider text-rapier-warm-yellow">
                    Visit us
                  </h3>
                  <address className="mb-2 text-sm not-italic leading-relaxed text-rapier-whitish">
                    T8 &amp; T9, Swastik Manandi Arcade, Subedar Chatram Road,
                    <br />
                    Seshadripuram, Bengaluru 560020, India
                  </address>
                  <a
                    href="https://maps.app.goo.gl/ZGPxc4H4zc6NMYmT6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-white underline transition-colors hover:text-rapier-warm-yellow"
                  >
                    Find us on Google Maps ↗
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className={ICON_RING_CLASS}>
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                    />
                  </svg>
                </span>
                <div>
                  <h3 className="mb-1 text-sm font-semibold uppercase tracking-wider text-rapier-warm-yellow">
                    Call us
                  </h3>
                  <a
                    href="tel:+919148319993"
                    className="text-sm font-medium text-white no-underline transition-colors hover:text-rapier-warm-yellow"
                  >
                    +91 9148319993
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className={ICON_RING_CLASS}>
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
                    />
                  </svg>
                </span>
                <div>
                  <h3 className="mb-1 text-sm font-semibold uppercase tracking-wider text-rapier-warm-yellow">
                    Email us
                  </h3>
                  <a
                    href="mailto:info@maxxmedia.in"
                    className="text-sm font-medium text-white no-underline transition-colors hover:text-rapier-warm-yellow"
                  >
                    info@maxxmedia.in
                  </a>
                </div>
              </div>

              <div className="border-t border-white/10 pt-5">
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/75">
                  Connect with us
                </h3>
                <div className="flex items-center gap-3">
                  <a
                    href="https://www.instagram.com/maxx_business_media_pvt_ltd/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    title="Instagram"
                    className={SOCIAL_BADGE_CLASS}
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>

                  <a
                    href="https://www.linkedin.com/company/maxx-business-media/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                    className={SOCIAL_BADGE_CLASS}
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Us Enquiry Form */}
          <div className="rounded-2xl border border-white/12 bg-[linear-gradient(145deg,#1e1a27_0%,#151120_100%)] p-7 shadow-[0_18px_46px_rgba(0,0,0,0.28)] md:p-9 lg:p-10">
            <h2 className="mb-2 text-2xl font-bold text-white md:text-3xl">
              Send us an enquiry
            </h2>
            <p className="mb-7 text-sm text-rapier-whitish/80">
              Fill out the form below and a member of our team will get back to you.
            </p>
            <ContactForm source="contact-page" />
          </div>
        </div>
      </div>
    </section>
  );
}
