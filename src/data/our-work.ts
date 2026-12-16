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
      title: 'DIEMEX Tooling & Die Engineering Live Showcase',
      cardImage: '/images/casestudy/Events/Casestudy2.jpg',
      cardAlt: 'DIEMEX exhibitor booth demonstrating precision press and die tooling',
    },
    {
      slug: 'alk-at-eaaci-2026',
      title: 'DIEMEX Automotive Stamping & Transfer Tooling Pavilion',
      cardImage: '/images/casestudy/Exhibition/Casestudy3.jpg',
      cardAlt: 'DIEMEX automotive body stamping and transfer tooling exhibit',
    },
    {
      slug: 'motability-scheme-live-digital-event-ecosystem',
      title: 'DIEMEX Press Tools & Stamping Exhibitor Showcase',
      cardImage: '/images/casestudy/Events/Casestudy4.jpg',
      cardAlt: 'DIEMEX automotive stamping and press tools exhibition booth',
    },
    {
      slug: 'renault-pro-conference',
      title: 'Fitness Fest Conference – Wellness, Strength & Industry Forum',
      cardImage: '/images/casestudy/Conference/Casestudy1.jpg',
      cardAlt: 'Fitness Fest Conference keynote and industry forum',
    },
    {
      slug: 'renault-at-commercial-vehicle-show',
      title: 'IndiaMetExpo – Precision Metrology & Measurement Expo',
      cardImage: '/images/casestudy/Exhibition/Casestudy4.jpg',
      cardAlt: 'IndiaMetExpo exhibition hall overhead branding and visitor floor',
    },
    {
      slug: 'wise',
      title: 'DIEMEX Custom Mould & Precision Engineering Pavilion',
      cardImage: '/images/casestudy/Exhibition/Casestudy5.jpg',
      cardAlt: 'DIEMEX pavilion showcasing precision dies and industrial moulds',
    },
    {
      slug: 'diemex-title-sponsorship',
      title: 'DIEMEX Title & Presenting Exhibition Sponsorship',
      cardImage: '/images/casestudy/sponsorship/Casestudy1.jpg',
      cardAlt: 'DIEMEX Title and Presenting Sponsorship',
    },
    {
      slug: 'diemex-flagship-pavilion',
      title: 'IndiaMetExpo & DIEMEX Flagship Industrial Pavilion',
      cardImage: '/images/casestudy/Exhibition/Casestudy6.jpg',
      cardAlt: 'IndiaMetExpo and DIEMEX flagship industrial exhibition floor',
    },
    {
      slug: 'pri-in-person-conference',
      title: 'DIEMEX Technical Conference – Precision Tooling & Die Engineering',
      cardImage: '/images/casestudy/Conference/Casestudy2.jpg',
      cardAlt: 'DIEMEX Technical Conference stage and engineering delegates',
    },
  ],
};

export const OUR_WORK_LOGO_CAROUSEL: LogoCarouselBlockProps = {
  id: 'block-69b034da12524',
  topBorderWhite: true,
  title: "Brands we've worked with",
  logos: GLOBAL_EXHIBITOR_LOGOS,
};
