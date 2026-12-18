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

export type WorkCardCategory = Exclude<WorkCategoryValue, 'all'>;

export interface OurWorkCardItem {
  slug: string;
  title: string;
  description: string;
  eventDate: string;
  location: string;
  href?: string;
  cardImage: string;
  cardAlt: string;
  categories: WorkCardCategory[];
}

/** Pick a subset of shared work category filters while preserving canonical labels and order. */
export function pickWorkFilters(values: WorkCategoryValue[]) {
  const allowed = new Set<string>(values);
  return WORK_CATEGORY_FILTERS.filter((filter) => allowed.has(filter.value));
}

/**
 * Single source of truth for all /our-work cards across every category tab:
 * - 'conferences' -> Conferences
 * - 'events' -> Events
 * - 'exhibitions' -> Exhibitions
 * - 'integrated-live-experiences' -> Industrial Media & Publishing
 * - 'sponsorship-activation' -> Sponsorship & Activations
 */
export const OUR_WORK_CARDS: OurWorkCardItem[] = [
  {
    slug: 'diemex-international-die-mould-exhibition',
    title: 'Diemex 2027',
    description:
      'International Die & Mould Exhibition bringing together toolmakers, plastic injection mould builders, die-casting specialists, CNC machinery leaders, and automotive OEMs under one roof.',
    eventDate: '24 - 26 March 2027',
    location: 'Auto Cluster Exhibition Centre, Chinchwad, Pune, India',
    href: 'https://www.diemex.in/',
    cardImage: '/images/our-events/DiemexEdition3.jpg',
    cardAlt: 'DIEMEX International Die and Mould Exhibition stage presentation',
    categories: ['conferences', 'exhibitions', 'sponsorship-activation'],
  },
  {
    slug: 'indiametexpo-precision-metrology-measurement-expo',
    title: 'Indiamet',
    description:
      'IndiaMetExpo spotlights precision metrology, coordinate measuring machines (CMMs), optical inspection, calibration labs, and zero-defect quality engineering for modern manufacturing.',
    eventDate: '13 - 15 May 2027',
    location: 'Auto Cluster Exhibition Centre, Chinchwad, Pune, India',
    href: 'https://www.indiametexpo.com/',
    cardImage: '/images/our-events/IndiametBanner.jpg',
    cardAlt: 'IndiaMetExpo precision coordinate metrology and calibration showcase',
    categories: ['conferences', 'exhibitions', 'sponsorship-activation'],
  },
  {
    slug: 'fitness-fest-expo',
    title: 'Fitness Fest',
    description:
      'Fitness Fest Expo is a high-energy strength, wellness, and brand activation festival uniting athletes, fitness communities, nutrition brands, and interactive live competitions.',
    eventDate: 'Upcoming - 2027',
    location: 'Jayamahal Palace, Bangalore, Karnataka, India',
    cardImage: '/images/our-events/FitnessFest.jpg',
    cardAlt: 'Athletes competing in the Fitness Fest functional fitness arena',
    categories: ['events', 'sponsorship-activation'],
  },
  {
    slug: 'maxx-industrial-print-magazines',
    title: 'Biztrade Fairs',
    description:
      'B2B trade fair and industrial media platform connecting manufacturing exhibitors, machinery suppliers, and regional industry buyers through curated exhibitions and trade publishing.',
    eventDate: 'Year-Round B2B Platform',
    location: 'India',
    href: 'https://www.biztradefairs.com/',
    cardImage: '/images/our-events/BizTradeFairs.jpg',
    cardAlt: 'Biztrade Fairs',
    categories: ['integrated-live-experiences', 'sponsorship-activation'],
  },
  {
    slug: 'diemex-industrial-media-hub',
    title: 'Tooling Trends',
    description:
      'ToolingTrends.com is Maxx Business Media’s dedicated industrial media and publishing platform covering dies, moulds, cutting tools, tool steel, and smart manufacturing insights.',
    eventDate: 'Digital & Print Publishing',
    location: 'Global / ToolingTrends.com',
    href: 'https://www.toolingtrends.com/',
    cardImage: '/images/our-events/Tooling-Trends-banner.jpg',
    cardAlt: 'DIEMEX and ToolingTrends Industrial Media Hub',
    categories: ['integrated-live-experiences', 'sponsorship-activation'],
  },
  {
    slug: 'metrologyupdate-digital-platform',
    title: 'Metrology Update',
    description:
      'MetrologyUpdate.com delivers authoritative editorial coverage, product innovations, and technical intelligence across precision measurement, testing, and quality control.',
    eventDate: 'Digital & Print Publishing',
    location: 'Global / MetrologyUpdate.com',
    cardImage: '/images/our-events/MetrologyUpdate.jpg',
    cardAlt: 'MetrologyUpdate.com Precision Measurement Media',
    categories: ['integrated-live-experiences', 'sponsorship-activation'],
  },
];

export const OUR_WORK_HERO: HeroBannerProps = {
  id: 'block-696e663bd1ea1',
  aspectRatioClass: 'min-h-[22rem] xl:min-h-[28rem] 2xl:min-h-[32rem]',
  image: {
    src: '/images/headder/ourwork.jpg',
    alt: 'Maxx Business Media exhibitions and industry events',
    width: '2072',
    height: '1000',
    srcSet: '/images/headder/ourwork.jpg 2072w',
    sizes: '100vw',
  },
  overlayOpacity: 0.7,
  wideCol: true,
  heading: { level: 2, text: 'Connecting Industries Globally.', color: '#f2c418' },
  description:
    'Connecting industries through exhibitions, conferences and media.',
};

export const OUR_WORK_GRID: WorkGridBlockProps = {
  id: 'block-696e663bd202b',
  backgroundColor: '#05010f',
  heading: 'Upcoming Events',
  description: [
    {
      type: 'p',
      children: [
        'Maxx Business Media organises B2B exhibitions, conferences and industry events focused on manufacturing and engineering sectors. Through our online platforms and industrial magazines, we connect businesses, showcase innovations and create valuable industry opportunities.',
      ],
    },
  ],
  initialCategory: 'all',
  filterSectors: [],
  filters: WORK_CATEGORY_FILTERS,
  initialItems: OUR_WORK_CARDS.slice(0, 10),
};

export const OUR_WORK_PAST_EVENTS_GRID: WorkGridBlockProps = {
  id: 'our-work-past-events',
  backgroundColor: '#05010f',
  heading: 'Past Events',
  filters: [],
  hideLoadMore: true,
  initialItems: [
    {
      slug: 'diemex-automotive-tooling-casting-pavilion',
      title: 'Diemex 2023',
      description:
        'DIEMEX 2023 brought together leading die and mould manufacturers, automotive tooling engineers, and precision machinery suppliers across India’s manufacturing corridor.',
      eventDate: '2023 Edition',
      location: 'Pune, India',
      cardImage: '/images/our-events/DiemexEdition1.jpg',
      cardAlt: 'DIEMEX 2023 Exhibition',
    },
    {
      slug: 'diemex-smart-manufacturing-automation-showcase',
      title: 'Diemex 2025',
      description:
        'DIEMEX 2025 showcased smart manufacturing, CNC automation, custom mould engineering, and high-precision tooling solutions for OEMs and Tier-1 suppliers.',
      eventDate: '2025 Edition',
      location: 'Pune, India',
      cardImage: '/images/our-events/DiemexEdition2.jpg',
      cardAlt: 'DIEMEX 2025 Exhibition',
    },
  ],
};

export const OUR_WORK_LOGO_CAROUSEL: LogoCarouselBlockProps = {
  id: 'block-69b034da12524',
  topBorderWhite: true,
  title: "Brands we've worked with",
  logos: GLOBAL_EXHIBITOR_LOGOS,
};
