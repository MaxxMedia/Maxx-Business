import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const PHARMACEUTICAL_FILTERS = [
  { label: 'All categories', value: 'all' },
  { label: 'Exhibitions', value: 'exhibitions' },
  { label: 'Industrial Media & Publishing', value: 'integrated-live-experiences' },
];

const PHARMACEUTICAL_CASE_STUDIES = [
  {
    slug: 'alk-at-eaaci-2026',
    title: 'ALK at EAACI',
    cardImage: '/wp-content/uploads/2026/06/ALK-EAACI-Rapiergroup-6-1024x676.jpg',
    cardAlt: 'ALK Eaaci Rapier Group',
  },
  {
    slug: 'indiametexpo-media-campaigns',
    title: 'IndiaMetExpo Integrated B2B Media & Audience Campaigns',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy7.jpg',
    cardAlt: 'IndiaMetExpo Integrated B2B Media Campaigns',
  },
  {
    slug: 'alk-at-eaaci-2025',
    title: 'ALK at EAACI',
    cardImage: '/wp-content/uploads/2025/07/ALK-4-1024x789.jpg',
    cardAlt: 'ALK exhibition stand',
  },
];

/** Filterable pharmaceutical case studies grid section for `/our-work/pharmaceutical`. */
export default function PharmaceuticalCaseStudiesSection() {
  return (
    <WorkGridBlock
      id="block-696e663bd202b"
      backgroundColor="#05010f"
      heading="Pharmaceutical Event Agency"
      description={
        <p>
          Our work in the pharmaceutical and healthcare sector blends scientific accuracy,
          compliance, accessibility and clear audience journeys. These case studies show how we
          support HCPs, patients and partners with carefully crafted congress experiences,
          exhibitions and medical events that put people first.
        </p>
      }
      initialCategory="all"
      filterSectors={['33']}
      filters={PHARMACEUTICAL_FILTERS}
      initialItems={PHARMACEUTICAL_CASE_STUDIES}
    />
  );
}
