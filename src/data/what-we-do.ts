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
          'Complex, multi‑venue, multi‑day and global, this is where we excel. We bring together show management, technical direction, stage and environment design, multimedia, registration and engagement to create coherent journeys across conferences, exhibitions, and social programmes. The result is a smooth production ecosystem: creative clarity up front, operational precision behind the scenes, and performance tracked through accurate analytics and reporting.',
        ],
      },
    ],
    ctaLabel: 'Learn more',
    ctaHref: '/our-work/integrated-live-experiences',
    imageSrc: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7.jpg',
    imageAlt: 'Exhibition stands at Cisco World of Solutions',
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
          'Turn pivotal moments into meaningful outcomes. Maxx Business Media  designs and delivers conferences end-to-end, blending strategy, content, creative, and seamless production so your audience gains clarity, energy and direction. With integrated capabilities across event production (from speaker support to programme design and hybrid streaming), logistics (venue, travel, accommodation), digital registration and onsite technology, plus ISO/GDPR‑aligned governance, we remove complexity and show impact through attendee tracking and outcomes‑focused reporting.',
        ],
      },
    ],
    ctaLabel: 'Learn more',
    ctaHref: '/our-work/conferences',
    imageSrc: '/wp-content/uploads/2025/08/RCOG-World-Congress-3.jpg',
    imageAlt: 'RCOG World Congress Event',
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
          'Make every square metre work harder. From content development and design & build to staff preparation, live show management and experiential engagement, Maxx Business Media  creates exhibition environments that attract, involve and convert. Programme management, data and analytics and actionable insights ensure your presence aligns with commercial goals, helping you capture attention on the day and long‑term value.',
        ],
      },
    ],
    ctaLabel: 'Learn more',
    ctaHref: '/our-work/professional-exhibition-organisers',
    imageSrc: '/wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4.jpg',
    imageAlt: 'BCI exhibition stand',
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
          'When you need a moment to deliver more; gala dinners, celebrations, media launches, building openings, hospitality or hybrid formats – we craft experiences that connect audiences to your story and your objectives. Our multidisciplinary team leads production, logistics, creative and design, and digital technology, supported by rigorous project management and clear measurement (from audience insights to event impact and sustainability reporting) to demonstrate ROI on every brief.',
        ],
      },
    ],
    ctaLabel: 'Learn more',
    ctaHref: '/our-work/events',
    imageSrc: '/wp-content/uploads/2020/03/Audi-Pro-Track-and-Graduation-2.jpg',
    imageAlt: 'Audi Pro Track and Graduation',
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
          'Unlock new revenue and amplify reach. From income planning and forecasting to stakeholder management and end‑to‑end activation and fulfilment, Maxx Business Media  builds sponsorship programmes that add value for partners and audiences. Integrated project management, strategy and data & analytics ensure clear deliverables, transparent performance, and measurable return on every package.',
        ],
      },
    ],
    ctaLabel: 'Learn more',
    ctaHref: '/our-work/sponsorship-activation',
    imageSrc: '/wp-content/uploads/2026/03/Sponsorship3.jpg',
    imageAlt: 'Sibos sponsorship',
    imageWidth: '1063',
    imageHeight: '707',
  },
];

export const WHAT_WE_DO_BRAND_LOGOS: LogoSlide[] = GLOBAL_EXHIBITOR_LOGOS;
