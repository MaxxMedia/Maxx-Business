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
  videoSrc: '/wp-content/uploads/2026/03/maxx-v2.mp4',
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
    imageSrc: '/wp-content/uploads/2026/Exhibitions/Exhibitions and Trade Shows.webp',
    imageAlt: 'DIEMEX and IndiaMetExpo exhibition and trade show floor',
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
    imageSrc: '/wp-content/uploads/2026/conference/conference and summit.webp',
    imageAlt: 'Maxx Business Media industrial conference and technical summit stage',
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
    imageSrc: '/wp-content/uploads/2026/Networking/Business Forum.webp',
    imageAlt: 'Maxx Business Media B2B industry networking and business forum',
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
    imageSrc: '/wp-content/uploads/2026/Events/Events.webp',
    imageAlt: 'Fitness Fest Expo live event and consumer festival activation',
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
    imageSrc: '/wp-content/uploads/2026/sponsorship/sponsorship activation.webp',
    imageAlt: 'Sponsorship and brand partnerships',
    imageWidth: '2072',
    imageHeight: '1596',
  },
];

export const HOME_WORK_GALLERY: ImageGalleryItem[] = [
  {
    src: '/wp-content/uploads/2026/our-work/Outside1.webp',
    alt: 'Diemex exhibition stands',
    width: '3200',
    height: '2400',
    caption: 'DIEMEX 2027',
  },
  {
    src: '/wp-content/uploads/2026/our-work/Outside2.webp',
    alt: 'Diemex exhibition stands',
    width: '3200',
    height: '2400',
    caption: 'DIEMEX 2027',
  },
  {
    src: '/wp-content/uploads/2026/our-work/Outside3.webp',
    alt: 'Fitness Fest Expo',
    width: '3200',
    height: '2400',
    caption: 'Fitness Fest Expo',
  },
  {
    src: '/wp-content/uploads/2026/our-work/Outside4.webp',
    alt: 'Fitness Fest Expo',
    width: '3200',
    height: '2400',
    caption: 'FITNESS FEST EXPO',
  },
  {
    src: '/wp-content/uploads/2026/our-work/Outside5.webp',
    alt: 'INDIAMET EXPO',
    width: '3200',
    height: '2400',
    caption: 'INDIAMET EXPO',
  },
];
