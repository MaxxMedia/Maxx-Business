import type { HeroBannerProps } from '@/lib/block-types';
import type { WorkGridBlockProps } from '@/components/blocks/WorkGridBlock';
import type { LogoCarouselBlockProps } from '@/components/blocks/LogoCarouselBlock';
import { GLOBAL_EXHIBITOR_LOGOS, WORK_CATEGORY_FILTERS } from '@/data/shared';

export type WorkCategoryValue =
  | 'all'
  | 'conferences'
  | 'events'
  | 'exhibitions'
  | 'integrated-live-experiences'
  | 'sponsorship-activation';

/** Pick a subset of shared work category filters while preserving canonical labels and order. */
export function pickWorkFilters(values: WorkCategoryValue[]) {
  const allowed = new Set<string>(values);
  return WORK_CATEGORY_FILTERS.filter((filter) => allowed.has(filter.value));
}

export const OUR_WORK_HERO: HeroBannerProps = {
  id: 'block-696e663bd1ea1',
  aspectRatioClass: 'xl:aspect-[200/49] 2xl:aspect-[40/9]',
  image: {
    src: '/wp-content/uploads/2026/03/Maxx Business Media _Services.jpg',
    alt: 'Sibos closing event',
    width: '2072',
    height: '1000',
    srcSet: '/wp-content/uploads/2026/03/Maxx Business Media _Services.jpg 2072w',
    sizes: '100vw',
  },
  overlayOpacity: 0.7,
  wideCol: true,
  heading: { level: 2, text: 'We create powerful human experiences', color: '#f2c418' },
  description:
    'It’s our simple passion and purpose, and along with our niche, connecting people and brands, it keeps us focused on what we are all about.',
};

export const OUR_WORK_GRID: WorkGridBlockProps = {
  id: 'block-696e663bd202b',
  backgroundColor: '#05010f',
  heading: 'Our Work',
  description: [
    {
      type: 'p',
      children: [
        'We’re a full-service agency with a talented multi-skilled team covering all aspects of event, experiential, content and exhibition design, underpinned by very strong operational delivery and creative teams. Our work may vary in type, scale and budget, but it’s all driven by the same passion, purpose, and clearly defined niche.',
      ],
    },
  ],
  initialCategory: 'all',
  filterSectors: [],
  filters: WORK_CATEGORY_FILTERS,
  initialItems: [
    {
      slug: 'sibos',
      title: 'Sibos',
      cardImage: '/wp-content/uploads/2026/11/Sibos26_7-1024x789.jpg',
      cardAlt: '',
    },
    {
      slug: 'denza-flash-charging-showcase',
      title: 'DENZA Flash Charging Showcase',
      cardImage: '/wp-content/uploads/2026/07/DENZA-Maxx Business Media -Flash-Charging-4-1024x676.jpg',
      cardAlt: 'DENZA cars and a FLASH charger outside',
    },
    {
      slug: 'alk-at-eaaci-2026',
      title: 'ALK at EAACI',
      cardImage: '/wp-content/uploads/2026/06/ALK-EAACI-Maxx Business Media -6-1024x676.jpg',
      cardAlt: 'ALK Eaaci Rapier Group',
    },
    {
      slug: 'motability-scheme-live-digital-event-ecosystem',
      title: 'Motability Scheme Live – Digital Event Ecosystem',
      cardImage:
        '/wp-content/uploads/2026/06/Motability-Scheme-Live-Digital-Event-Ecosystem-1-1024x676.jpg',
      cardAlt: 'Someone using a laptop to register for event tickets for Motability Scheme Live',
    },
    {
      slug: 'renault-pro-conference',
      title: 'Renault Pro+ Conference',
      cardImage: '/wp-content/uploads/2026/06/Renault-Pro-Conference1-1024x676.jpg',
      cardAlt: 'Renault Pro Conference',
    },
    {
      slug: 'renault-at-commercial-vehicle-show',
      title: 'Renault at Commercial Vehicle Show',
      cardImage: '/wp-content/uploads/2026/05/Renault-CV-Show-1-1024x676.jpg',
      cardAlt: 'A van at the CV show in Birmigham',
    },
    {
      slug: 'wise',
      title: 'Wise',
      cardImage: '/wp-content/uploads/2026/11/Wise5-1024x676.jpg',
      cardAlt: 'Wise exhibition stand st Sibos Miami',
    },
    {
      slug: 'denza-rpo-80th-anniversary-gala',
      title: 'Denza Sponsorship',
      cardImage: '/wp-content/uploads/2026/03/Denza3-1024x789.jpg',
      cardAlt: 'Denza launch event',
    },
    {
      slug: 'swift-stand-at-sibos',
      title: 'Swift Stand at Sibos',
      cardImage: '/wp-content/uploads/2026/03/SS03-1024x789.jpg',
      cardAlt: 'Swift stand at Sibos',
    },
    {
      slug: 'pri-in-person-conference',
      title: 'PRI in Person – Conference',
      cardImage: '/wp-content/uploads/2026/03/PRI-in-Person-Conference7-1024x789.jpg',
      cardAlt: 'PRI-in-Person Conference',
    },
  ],
};

export const OUR_WORK_LOGO_CAROUSEL: LogoCarouselBlockProps = {
  id: 'block-69b034da12524',
  topBorderWhite: true,
  title: "Brands we've worked with",
  logos: GLOBAL_EXHIBITOR_LOGOS,
};
