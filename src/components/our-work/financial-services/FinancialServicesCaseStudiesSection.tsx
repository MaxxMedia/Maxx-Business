import WorkGridBlock from '@/components/blocks/WorkGridBlock';
import { WORK_CATEGORY_FILTERS } from '@/data/shared';

const FINANCIAL_CASE_STUDIES = [
  {
    slug: 'sibos',
    title: 'Sibos',
    cardImage: '/wp-content/uploads/2026/11/Sibos26_7-1024x789.jpg',
    cardAlt: '',
  },
  {
    slug: 'wise',
    title: 'Wise',
    cardImage: '/wp-content/uploads/2026/11/Wise5-1024x676.jpg',
    cardAlt: 'Wise exhibition stand st Sibos Miami',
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
  {
    slug: 'sibos-frankfurt',
    title: 'Sibos',
    cardImage: '/wp-content/uploads/2026/03/EXStage-1024x789.jpg',
    cardAlt: 'Sibos exhibitor stage',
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
    slug: 'sibos-sponsorship',
    title: 'Sibos Sponsorship',
    cardImage: '/wp-content/uploads/2026/03/Sponsorship_4-1024x789.jpg',
    cardAlt: 'Sibos outdoor sponsorship',
  },
  {
    slug: 'pri-in-person',
    title: 'PRI in Person',
    cardImage: '/wp-content/uploads/2026/03/PRI-in-Person-1-1024x789.jpg',
    cardAlt: 'PRI in Person',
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
