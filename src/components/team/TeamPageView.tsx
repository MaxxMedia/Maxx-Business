import Link from 'next/link';
import type { TeamMemberItem } from '@/lib/types';

export interface TeamPageViewProps {
  members: TeamMemberItem[];
  backendUnavailable?: boolean;
}

const SOCIAL_ICON_BADGE_CLASS =
  'inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] text-white shadow-[0_4px_14px_rgba(103,19,210,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:border-rapier-warm-yellow hover:text-rapier-warm-yellow';

const CONTACT_PILL_CLASS =
  'inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-rapier-primary/80 px-4 py-2 text-xs font-semibold text-white no-underline transition-all duration-200 hover:border-rapier-warm-yellow/70 hover:text-rapier-warm-yellow';

const CONTACT_ICON_RING_CLASS =
  'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] text-white';

/** Public /team directory displaying each teammate's portrait on the left and bio card on the right. */
export default function TeamPageView({
  members,
  backendUnavailable = false,
}: TeamPageViewProps) {
  return (
    <section className="bg-rapier-primary py-16 text-white lg:py-24">
      <div className="site-container">
        <div className="mb-12 max-w-3xl">
          <p className="mb-2 font-[Mulish,sans-serif] text-[0.875rem] font-semibold uppercase tracking-[0.14em] text-rapier-warm-yellow">
            Leadership &amp; Specialists
          </p>
          <h2 className="mb-4 text-[clamp(1.85rem,3.4vw,2.9rem)] font-bold tracking-[-0.03em] text-white">
            The people creating powerful business connections
          </h2>
          <p className="m-0 text-[1.05rem] leading-[1.7] text-rapier-whitish">
            Our multidisciplinary team brings together strategists, producers, designers, and
            industry specialists dedicated to delivering memorable exhibitions, conferences, and
            live experiences around the world.
          </p>
        </div>

        {backendUnavailable ? (
          <div className="rounded-2xl border border-rapier-warm-yellow/40 bg-rapier-secondary p-8 text-center">
            <h3 className="mb-2 text-xl font-bold text-white">
              Team directory temporarily unavailable
            </h3>
            <p className="m-0 text-sm text-rapier-whitish">
              We&apos;re unable to load our team profiles right now. Please check back shortly.
            </p>
          </div>
        ) : members.length === 0 ? (
          <div className="rounded-2xl border border-white/15 bg-rapier-secondary p-10 text-center">
            <h3 className="mb-2 text-xl font-bold text-white">Team profiles coming soon</h3>
            <p className="mx-auto mb-6 max-w-lg text-sm text-rapier-whitish">
              Our leadership and delivery team profiles are being updated. Interested in joining
              Maxx Business Media?
            </p>
            <Link
              href="/careers"
              className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-6 py-2.5 text-sm font-semibold text-white no-underline transition-opacity hover:opacity-90"
            >
              Explore open roles
            </Link>
          </div>
        ) : (
          <div className="space-y-8 lg:space-y-10">
            {members.map((member) => {
              const paragraphs = member.bio
                .split(/\n{2,}/)
                .map((p) => p.trim())
                .filter(Boolean);

              const hasContactOrSocial = Boolean(
                member.phone || member.email || member.linkedinUrl || member.instagramUrl
              );

              return (
                <article
                  key={member.id}
                  className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[400px_minmax(0,1fr)]"
                >
                  {/* Left: Teammate Portrait Image */}
                  <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-rapier-secondary shadow-[0_18px_46px_rgba(0,0,0,0.32)]">
                    <div className="aspect-[4/4.3] h-full w-full lg:aspect-auto lg:min-h-[380px]">
                      <img
                        src={member.imageUrl}
                        alt={`${member.name} — ${member.role}`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>

                  {/* Right: Clean Rectangular Details Card */}
                  <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[linear-gradient(145deg,#1e1a27_0%,#151120_100%)] p-7 shadow-[0_18px_46px_rgba(0,0,0,0.28)] md:p-9 lg:p-10">
                    <div>
                      <div className="mb-3 flex flex-wrap items-center gap-2.5">
                        {member.department && (
                          <span className="inline-flex bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-3 py-1 font-[Mulish,sans-serif] text-[0.75rem] font-semibold uppercase tracking-wider text-white">
                            {member.department}
                          </span>
                        )}
                      </div>

                      <h3 className="mb-1 text-[clamp(1.6rem,2.6vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white">
                        {member.name}
                      </h3>
                      <p className="mb-5 text-[1.05rem] font-semibold text-rapier-warm-yellow">
                        {member.role}
                      </p>

                      <div className="mb-6 h-px w-16 bg-[linear-gradient(90deg,#cc208e,#6713d2)]" />

                      <div className="space-y-3.5 text-[1rem] leading-[1.7] text-rapier-whitish">
                        {paragraphs.map((paragraph, idx) => (
                          <p key={idx} className="m-0 whitespace-pre-line">
                            {paragraph}
                          </p>
                        ))}
                      </div>

                      {member.highlights.length > 0 && (
                        <div className="mt-6 border-t border-white/10 pt-5">
                          <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-white/75">
                            Key Focus &amp; Expertise
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {member.highlights.map((item, idx) => (
                              <span
                                key={idx}
                                className="rounded-full border border-white/15 bg-rapier-primary/70 px-3.5 py-1 text-xs font-medium text-rapier-whitish"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {hasContactOrSocial && (
                      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                        <div className="flex flex-wrap items-center gap-3">
                          {member.phone && (
                            <a
                              href={`tel:${member.phone.replace(/\s+/g, '')}`}
                              className={CONTACT_PILL_CLASS}
                              aria-label={`Call ${member.name}`}
                            >
                              <span className={CONTACT_ICON_RING_CLASS}>
                                <svg
                                  className="h-3.5 w-3.5"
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
                              <span>{member.phone}</span>
                            </a>
                          )}

                          {member.email && (
                            <a
                              href={`mailto:${member.email}`}
                              className={CONTACT_PILL_CLASS}
                              aria-label={`Email ${member.name}`}
                            >
                              <span className={CONTACT_ICON_RING_CLASS}>
                                <svg
                                  className="h-3.5 w-3.5"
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
                              <span>{member.email}</span>
                            </a>
                          )}
                        </div>

                        {(member.linkedinUrl || member.instagramUrl) && (
                          <div className="flex items-center gap-2.5">
                            {member.linkedinUrl && (
                              <a
                                href={member.linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${member.name} on LinkedIn`}
                                title="LinkedIn"
                                className={SOCIAL_ICON_BADGE_CLASS}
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
                            )}

                            {member.instagramUrl && (
                              <a
                                href={member.instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${member.name} on Instagram`}
                                title="Instagram"
                                className={SOCIAL_ICON_BADGE_CLASS}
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
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
