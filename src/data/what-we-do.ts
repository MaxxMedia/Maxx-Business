import type { ScrollServiceCard } from '@/components/blocks/ScrollAnimatedServices';
import type { HeroBannerProps, LogoSlide } from '@/lib/block-types';
import { GLOBAL_EXHIBITOR_LOGOS } from '@/data/shared';

export const WHAT_WE_DO_HERO: HeroBannerProps = {
  id: 'block-696a2dc3c9ab9',
  aspectRatioClass: 'xl:aspect-[200/49] 2xl:aspect-[40/9]',
  videoSrc: '/wp-content/uploads/2026/01/new_video-LOOP.mp4',
  wideCol: true,
  heading: { level: 2, text: 'Making Every Detail Count' },
  cta: { label: 'Explore our work', href: '/our-work' },
};

export const WHAT_WE_DO_SERVICES: ScrollServiceCard[] = [
  {
    title: 'Industrial Media & Publishing',
    href: '/our-work/integrated-live-experiences',
    description: [
      {
        type: 'p',
        children: [
          'Complex, multi-channel, and industry-wide—this is where Maxx Business Media excels. Through ToolingTrends.com, MetrologyUpdate.com, Maxx Industrial Magazines, and show dailies, we connect print, digital, and live exhibition ecosystems. The result is a unified B2B platform: authoritative editorial up front, targeted buyer reach across channels, and measurable engagement backed by clear analytics.',
        ],
      },
    ],
    ctaLabel: 'Learn more',
    ctaHref: '/our-work/integrated-live-experiences',
    imageSrc: '/images/casestudy/Exhibition/Casestudy2.jpg',
    imageAlt: 'Maxx Business Media industrial media portals and exhibition showcase',
    imageWidth: '2072',
    imageHeight: '1596',
  },
  {
    title: 'Conferences',
    href: '/our-work/conferences',
    description: [
      {
        type: 'p',
        children: [
          'Turn industry forums into meaningful commercial outcomes. Maxx Business Media designs and delivers conferences end-to-end across DIEMEX, IndiaMetExpo, and specialised summits—blending agenda strategy, technical speakers, creative staging, and seamless production. With integrated capabilities across programme curation, delegate registration, onsite technology, and structured data governance, we remove complexity and demonstrate impact through clear outcomes reporting.',
        ],
      },
    ],
    ctaLabel: 'Learn more',
    ctaHref: '/our-work/conferences',
    imageSrc: '/images/casestudy/Conference/Casestudy2.jpg',
    imageAlt: 'DIEMEX and IndiaMetExpo technical conference and industry summit',
    imageWidth: '2072',
    imageHeight: '1596',
  },
  {
    title: 'Exhibitions',
    href: '/our-work/professional-exhibition-organisers',
    description: [
      {
        type: 'p',
        children: [
          'Make every square metre work harder. From exhibition concept and floor-plan strategy to exhibitor acquisition, live show management, and buyer matchmaking, Maxx Business Media builds trade exhibition environments—including DIEMEX and IndiaMetExpo—that attract, engage, and convert. Disciplined operations, audience analytics, and actionable insights ensure your presence aligns with commercial goals and delivers long-term value.',
        ],
      },
    ],
    ctaLabel: 'Learn more',
    ctaHref: '/our-work/professional-exhibition-organisers',
    imageSrc: '/images/casestudy/Exhibition/Casestudy5.jpg',
    imageAlt: 'DIEMEX international die and mould trade exhibition floor',
    imageWidth: '2072',
    imageHeight: '1596',
  },
  {
    title: 'Events',
    href: '/our-work/events',
    description: [
      {
        type: 'p',
        children: [
          'When you need a live moment to deliver more—from Fitness Fest Expo arenas and brand festivals to executive dinners, product launches, and industry networking nights—we craft experiences that connect audiences with your story and objectives. Our multidisciplinary team leads production, venue logistics, creative design, and audience engagement, supported by rigorous project management and clear ROI measurement.',
        ],
      },
    ],
    ctaLabel: 'Learn more',
    ctaHref: '/our-work/events',
    imageSrc: '/images/casestudy/Events/Casestudy2.jpg',
    imageAlt: 'Fitness Fest Expo and Maxx Business Media live event showcase',
    imageWidth: '2072',
    imageHeight: '1596',
  },
  {
    title: 'Sponsorship & Activations',
    href: '/our-work/sponsorship-activation',
    description: [
      {
        type: 'p',
        children: [
          'Unlock new visibility and amplify brand reach. From bespoke sponsorship architecture and title partnerships to on-ground activation and digital promotion, Maxx Business Media builds sponsorship programmes across DIEMEX, IndiaMetExpo, Fitness Fest, and our industrial publications that create lasting value for partners and audiences with transparent deliverables and measurable return.',
        ],
      },
    ],
    ctaLabel: 'Learn more',
    ctaHref: '/our-work/sponsorship-activation',
    imageSrc: '/images/casestudy/sponsorship/Casestudy2.jpg',
    imageAlt: 'Brand sponsorship activation at Maxx Business Media exhibition',
    imageWidth: '1063',
    imageHeight: '707',
  },
];

export const WHAT_WE_DO_BRAND_LOGOS: LogoSlide[] = GLOBAL_EXHIBITOR_LOGOS;
