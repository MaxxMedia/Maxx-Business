import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const DEFENCE_FILTERS = [
  { label: 'All categories', value: 'all' },
  { label: 'Events', value: 'events' },
  { label: 'Exhibitions', value: 'exhibitions' },
];

const DEFENCE_CASE_STUDIES = [
  {
    slug: 'bae-systems-at-dsei',
    title: 'BAE Systems at DSEI',
    cardImage: '/wp-content/uploads/2026/08/BAE-Systems-6-1024x676.jpg',
    cardAlt: '',
  },
  {
    slug: 'mid-year-executive-seminar',
    title: 'Mid-Year Executive Seminar',
    cardImage: '/wp-content/uploads/2026/08/Executive-summit-2-1024x676.jpg',
    cardAlt: '',
  },
  {
    slug: 'bae-systems-farnborough',
    title: 'BAE Systems Farnborough',
    cardImage: '/wp-content/uploads/2026/08/BAE-Systems-1-1024x676.jpg',
    cardAlt: '',
  },
  {
    slug: 'bae-systems-agm',
    title: 'BAE Systems AGM',
    cardImage: '/wp-content/uploads/2026/08/BAE-AGM-2-1024x676.jpg',
    cardAlt: '',
  },
];

/** Filterable aerospace and defence case studies grid section for `/our-work/defence-and-aerospace`. */
export default function DefenceCaseStudiesSection() {
  return (
    <WorkGridBlock
      id="block-6a7ed8ce0a5cd"
      backgroundColor="#05010f"
      heading="Aerospace and Defence Event Experience"
      description={
        <p>
          Our aerospace and defence heritage spans more than two decades of delivering exhibitions,
          hospitality environments, conferences and stakeholder engagement programmes around the
          world. From international air shows and defence exhibitions to executive hospitality and
          temporary pavilion construction, we understand the unique demands of security-conscious,
          high-profile environments and deliver experiences that engage audiences and drive results.
        </p>
      }
      initialCategory="all"
      filterSectors={['37']}
      filters={DEFENCE_FILTERS}
      initialItems={DEFENCE_CASE_STUDIES}
    />
  );
}
