import type { ImageGalleryItem } from '@/components/blocks/ImageGalleryBlock';
import type { ScrollServiceCard } from '@/components/blocks/ScrollAnimatedServices';
import type { AwardSlide, HeroBannerProps, LogoSlide } from '@/lib/block-types';
import { CORE_COMPANY_AWARDS, GLOBAL_EXHIBITOR_LOGOS } from '@/data/shared';

export const HOME_EXHIBITOR_LOGOS: LogoSlide[] = GLOBAL_EXHIBITOR_LOGOS;
export const HOME_AWARDS: AwardSlide[] = CORE_COMPANY_AWARDS;

export const HOME_HERO: HeroBannerProps = {
  id: 'block-6966266a4d053',
  fullHeight: true,
  borderBottomWhite: true,
  videoSrc: '/wp-content/uploads/2026/03/Website-1920x1080-All-Stock-LOOP-Creative-CL.mp4',
  overlayOpacity: 0.45,
  wideCol: true,
  heading: { level: 1, text: 'Creating Powerful Business Connections' },
  description:
    'Maxx Business Media connects industries through impactful exhibitions, conferences and media, creating opportunities for business growth, innovation and global partnerships.',
  cta: { label: 'Explore our work', href: '/our-work' },
};

export const HOME_SERVICES: ScrollServiceCard[] = [
  {
    title: 'Exhibitions & Trade Shows',
    href: '/our-work/integrated-live-experiences',
    description: [
      {
        type: 'p',
        children: [
          'We conceptualise, plan and deliver industry-focused exhibitions and trade shows that bring businesses, manufacturers, technology providers and industry professionals together. From strategic planning and exhibitor management to marketing, visitor engagement and on-ground execution, we create platforms that showcase innovation, facilitate networking and generate valuable business opportunities.',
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
    title: 'Conferences & Summits',
    href: '/our-work/conferences',
    description: [
      {
        type: 'p',
        children: [
          'We organise industry-focused conferences, summits and business forums that bring together industry leaders, experts, decision-makers and professionals. From concept development and speaker coordination to programme management, sponsorships and event execution, we deliver engaging platforms for knowledge sharing, networking, collaboration and business growth.',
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
    title: 'Industry Networking & Business Forums',
    href: '/our-work/professional-exhibition-organisers',
    description: [
      {
        type: 'p',
        children: [
          'We create opportunities for meaningful business connections through industry networking events, B2B meetings and business forums. By bringing manufacturers, suppliers, technology providers and decision-makers together, we encourage collaboration, strengthen industry relationships and open doors to new business opportunities.',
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
          'We create and organise engaging public events and consumer-focused festivals that bring communities, brands and enthusiasts together. From fitness festivals and food festivals to pet exhibitions, dog shows and lifestyle events, we deliver exciting experiences that promote participation, entertainment, brand engagement and community connections.',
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
    title: 'Sponsorship & Brand Partnerships',
    href: '/our-work/sponsorship-activation',
    description: [
      {
        type: 'p',
        children: [
          'We connect brands with the right audiences through strategic sponsorship opportunities and brand partnerships across our exhibitions, conferences and festivals. From sponsorship planning and customised packages to brand visibility, promotional activities and on-ground activation, we help partners strengthen their market presence, engage target audiences and maximise business value.',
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

export const HOME_WORK_GALLERY: ImageGalleryItem[] = [
  {
    src: '/wp-content/uploads/2026/11/Sibos26_7.jpg',
    alt: '',
    width: '2072',
    height: '1596',
    caption: 'Sibos',
  },
  {
    src: '/wp-content/uploads/2026/03/SS03.jpg',
    alt: 'Swift stand at Sibos',
    width: '2072',
    height: '1596',
    caption: 'Swift stand at Sibos',
  },
  {
    src: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7.jpg',
    alt: 'Exhibition stands at Cisco World of Solutions',
    width: '2072',
    height: '1596',
    caption: 'Cisco Live World of Solutions',
  },
  {
    src: '/wp-content/uploads/2026/03/PRI-in-Person-1.jpg',
    alt: 'PRI in Person',
    width: '2072',
    height: '1596',
    caption: 'PRI in Person',
  },
  {
    src: '/wp-content/uploads/2025/08/RCOG-World-Congress-2025-1-1.jpg',
    alt: 'RCOG World Congress',
    width: '1920',
    height: '1080',
    caption: 'RCOG World Congress',
  },
];
