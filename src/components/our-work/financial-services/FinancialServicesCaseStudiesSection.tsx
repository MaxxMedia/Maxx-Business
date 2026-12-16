import WorkGridBlock from '@/components/blocks/WorkGridBlock';
import { WORK_CATEGORY_FILTERS } from '@/data/shared';

const INDUSTRIAL_FORUM_CASE_STUDIES = [
  {
    slug: 'diemex-industrial-media-hub',
    title: 'DIEMEX & ToolingTrends – Industrial Media Hub',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy1.jpg',
    cardAlt: 'DIEMEX and ToolingTrends Industrial Media Hub',
  },
  {
    slug: 'diemex-custom-mould-engineering-pavilion',
    title: 'DIEMEX Custom Mould & Precision Engineering Pavilion',
    cardImage: '/images/casestudy/Exhibition/Casestudy5.jpg',
    cardAlt: 'DIEMEX pavilion showcasing precision dies and custom industrial moulds',
  },
  {
    slug: 'diemex-flagship-pavilion',
    title: 'DIEMEX Flagship Industrial Pavilion',
    cardImage: '/images/casestudy/Exhibition/Casestudy6.jpg',
    cardAlt: 'IndiaMetExpo and DIEMEX flagship industrial exhibition floor',
  },
  {
    slug: 'diemex-technical-conference-precision-tooling',
    title: 'DIEMEX Technical Conference – Precision Tooling & Die Engineering',
    cardImage: '/images/casestudy/Conference/Casestudy2.jpg',
    cardAlt: 'DIEMEX Technical Conference',
  },
  {
    slug: 'toolingtrends-digital-platform',
    title: 'ToolingTrends.com – Global Die & Mould Media Platform',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy3.jpg',
    cardAlt: 'ToolingTrends.com Industrial Media Platform',
  },
  {
    slug: 'indiametexpo-quality-inspection-cmm-zone',
    title: 'IndiaMetExpo Quality Inspection & CMM Zone',
    cardImage: '/images/casestudy/Exhibition/Casestudy7.jpg',
    cardAlt: 'IndiaMetExpo coordinate measuring machine inspection zone',
  },
  {
    slug: 'maxx-awards-gala-industry-networking',
    title: 'Maxx Business Media Awards, Gala & Industry Networking',
    cardImage: '/images/casestudy/Events/Casestudy6.jpg',
    cardAlt: 'Maxx Business Media awards ceremony and industry networking gala',
  },
  {
    slug: 'diemex-outdoor-venue-branding',
    title: 'DIEMEX Outdoor, Registration & Venue Brand Activation',
    cardImage: '/images/casestudy/sponsorship/Casestudy2.jpg',
    cardAlt: 'DIEMEX Venue and Registration Brand Activation',
  },
  {
    slug: 'maxx-industrial-print-magazines',
    title: 'Maxx Industrial Magazines – Print & Digital B2B Publishing',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy6.jpg',
    cardAlt: 'Maxx Industrial Magazines Print and Digital Publishing',
  },
  {
    slug: 'diemex-global-machinery-trade-partnerships-pavilion',
    title: 'DIEMEX Global Machinery & Trade Partnerships Pavilion',
    cardImage: '/images/casestudy/Exhibition/Casestudy9.jpg',
    cardAlt: 'DIEMEX global machinery and international trade partnerships pavilion',
  },
];

/** Filterable industrial business forums case studies grid section for `/our-work/financial-services`. */
export default function FinancialServicesCaseStudiesSection() {
  return (
    <WorkGridBlock
      id="block-696e663bd202b"
      backgroundColor="#05010f"
      heading="Industrial Business Forums & Trade Programmes"
      description={
        <p>
          Our B2B forums, flagship exhibition pavilions and publishing initiatives bring OEMs,
          institutional buyers, association heads and technology leaders together. Explore how Maxx
          Business Media builds commercial momentum across manufacturing and engineering markets.
        </p>
      }
      initialCategory="all"
      filterSectors={['35']}
      filters={WORK_CATEGORY_FILTERS}
      initialItems={INDUSTRIAL_FORUM_CASE_STUDIES}
    />
  );
}
