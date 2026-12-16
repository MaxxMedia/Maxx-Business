import WorkGridBlock from '@/components/blocks/WorkGridBlock';
import { WORK_CATEGORY_FILTERS } from '@/data/shared';

const FINANCIAL_CASE_STUDIES = [
  {
    slug: 'diemex-industrial-media-hub',
    title: 'DIEMEX & ToolingTrends – Industrial Media Hub',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy1.jpg',
    cardAlt: 'DIEMEX and ToolingTrends Industrial Media Hub',
  },
  {
    slug: 'wise',
    title: 'Wise',
    cardImage: '/wp-content/uploads/2026/11/Wise5-1024x676.jpg',
    cardAlt: 'Wise exhibition stand st Sibos Miami',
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
  {
    slug: 'toolingtrends-digital-platform',
    title: 'ToolingTrends.com – Global Die & Mould Media Platform',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy3.jpg',
    cardAlt: 'ToolingTrends.com Industrial Media Platform',
  },
  {
    slug: 'societe-generale',
    title: 'Société Générale',
    cardImage: '/wp-content/uploads/2025/10/Societe-Generale-3-1024x789.jpg',
    cardAlt: 'Société Générale exhibition stand',
  },
  {
    slug: 'sibos-food-hall-closing-event',
    title: 'Sibos Food Hall & Closing Event',
    cardImage: '/wp-content/uploads/2026/03/Party-1024x789.jpg',
    cardAlt: 'Sibos closing event',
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
    slug: 'banco-keve-bci',
    title: 'Banco KEVE & BCI',
    cardImage: '/wp-content/uploads/2025/10/Banco-KEVE-and-BCI-4-1024x789.jpg',
    cardAlt: 'BCI exhibition stand',
  },
];

/** Filterable financial services case studies grid section for `/our-work/financial-services`. */
export default function FinancialServicesCaseStudiesSection() {
  return (
    <WorkGridBlock
      id="block-696e663bd202b"
      backgroundColor="#05010f"
      heading="Financial Services Event Management"
      description={
        <p>
          Our work across financial services brings complex ideas, stakeholder needs and high‑value
          conversations into clear, confident and well‑structured experiences. These examples
          highlight how we support global banks, payment companies and fintechs in creating secure,
          insight‑rich events that build trust and deliver measurable value.
        </p>
      }
      initialCategory="all"
      filterSectors={['35']}
      filters={WORK_CATEGORY_FILTERS}
      initialItems={FINANCIAL_CASE_STUDIES}
    />
  );
}
