import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const INTEGRATED_LIVE_FILTERS = [
  { label: 'Industrial Media & Publishing', value: 'integrated-live-experiences' },
];

const INTEGRATED_LIVE_CASE_STUDIES = [
  {
    slug: 'diemex-industrial-media-hub',
    title: 'DIEMEX & ToolingTrends – Industrial Media Hub',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy1.jpg',
    cardAlt: 'DIEMEX and ToolingTrends Industrial Media Hub',
  },
  {
    slug: 'diemex-flagship-pavilion',
    title: 'DIEMEX Flagship Industrial Pavilion',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy2.jpg',
    cardAlt: 'IndiaMetExpo and DIEMEX flagship industrial exhibition floor',
  },
  {
    slug: 'toolingtrends-digital-platform',
    title: 'ToolingTrends.com – Global Die & Mould Media Platform',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy3.jpg',
    cardAlt: 'ToolingTrends.com Industrial Media Platform',
  },
  {
    slug: 'metrologyupdate-digital-platform',
    title: 'MetrologyUpdate.com – Precision Measurement & Quality Media',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy4.jpg',
    cardAlt: 'MetrologyUpdate.com Precision Measurement Media',
  },
  {
    slug: 'diemex-robotics-automation-media',
    title: 'DIEMEX Robotics & Smart Manufacturing Media',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy5.jpg',
    cardAlt: 'DIEMEX Robotics and Smart Manufacturing Industrial Media',
  },
  {
    slug: 'maxx-industrial-print-magazines',
    title: 'Maxx Industrial Magazines – Print & Digital B2B Publishing',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy6.jpg',
    cardAlt: 'Maxx Industrial Magazines Print and Digital Publishing',
  },
  {
    slug: 'indiametexpo-media-campaigns',
    title: 'IndiaMetExpo Integrated B2B Media & Audience Campaigns',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy7.jpg',
    cardAlt: 'IndiaMetExpo Integrated B2B Media Campaigns',
  },
];

/** Filterable case studies grid section for `/our-work/integrated-live-experiences`. */
export default function IntegratedLiveCaseStudiesSection() {
  return (
    <WorkGridBlock
      id="block-69c5273eaa30a"
      backgroundColor="#05010f"
      initialCategory="integrated-live-experiences"
      filterSectors={[]}
      filters={INTEGRATED_LIVE_FILTERS}
      initialItems={INTEGRATED_LIVE_CASE_STUDIES}
    />
  );
}
