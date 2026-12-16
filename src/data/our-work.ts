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
    src: '/images/headder/ourwork.jpg',
    alt: 'Sibos closing event',
    width: '2072',
    height: '1000',
    srcSet: '/images/headder/ourwork.jpg 2072w',
    sizes: '100vw',
  },
  overlayOpacity: 0.7,
  wideCol: true,
  heading: { level: 2, text: 'Connecting Industries Globally.', color: '#f2c418' },
  description:
'Connecting industries through exhibitions, conferences and media.'};

export const OUR_WORK_GRID: WorkGridBlockProps = {
  id: 'block-696e663bd202b',
  backgroundColor: '#05010f',
  heading: 'Our Work',
  description: [
    {
      type: 'p',
      children: [
        'Maxx Business Media organises B2B exhibitions, conferences and industry events focused on manufacturing and engineering sectors.Through our online platforms and industrial magazines, we connect businesses, showcase innovations and create valuable industry opportunities.,',
      ],

          },
  ],
  initialCategory: 'all',
  filterSectors: [],
  filters: WORK_CATEGORY_FILTERS,
  initialItems: [
    {
      slug: 'diemex-industrial-media-hub',
      title: 'DIEMEX & ToolingTrends – Industrial Media Hub',
      cardImage: '/images/casestudy/Indusrtial Media/Casestudy1.jpg',
      cardAlt: 'DIEMEX and ToolingTrends Industrial Media Hub',
    },
    {
      slug: 'denza-flash-charging-showcase',
      title: 'DENZA Flash Charging Showcase',
      cardImage: '/wp-content/uploads/2026/07/DENZA-Rapiergroup-Flash-Charging-4-1024x676.jpg',
      cardAlt: 'DENZA cars and a FLASH charger outside',
    },
    {
      slug: 'alk-at-eaaci-2026',
      title: 'ALK at EAACI',
      cardImage: '/wp-content/uploads/2026/06/ALK-EAACI-Rapiergroup-6-1024x676.jpg',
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
      cardImage: '/images/casestudy/Events/Casestudy2.jpg',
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
      slug: 'diemex-title-sponsorship',
      title: 'DIEMEX Title & Presenting Exhibition Sponsorship',
      cardImage: '/images/casestudy/sponsorship/Casestudy1.jpg',
      cardAlt: 'DIEMEX Title and Presenting Sponsorship',
    },
    {
      slug: 'diemex-flagship-pavilion',
      title: 'DIEMEX Flagship Industrial Pavilion & Live Zone',
      cardImage: '/images/casestudy/Exhibition/Casestudy6.jpg',
      cardAlt: 'DIEMEX Flagship Industrial Pavilion',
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
