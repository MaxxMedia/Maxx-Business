import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const INTEGRATED_LIVE_FILTERS = [
  { label: 'Industrial Media & Publishing', value: 'integrated-live-experiences' },
];

const INTEGRATED_LIVE_CASE_STUDIES = [
  {
    slug: 'sibos',
    title: 'Sibos',
    cardImage: '/wp-content/uploads/2026/11/Sibos26_7-1024x789.jpg',
    cardAlt: '',
  },
  {
    slug: 'swift-stand-at-sibos',
    title: 'Swift Stand at Sibos',
    cardImage: '/wp-content/uploads/2026/03/SS03-1024x789.jpg',
    cardAlt: 'Swift stand at Sibos',
  },
  {
    slug: 'sibos-frankfurt',
    title: 'Sibos',
    cardImage: '/wp-content/uploads/2026/03/EXStage-1024x789.jpg',
    cardAlt: 'Sibos exhibitor stage',
  },
  {
    slug: 'cisco-live-world-of-solutions',
    title: 'Cisco Live World of Solutions',
    cardImage: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7-1024x789.jpg',
    cardAlt: 'Exhibition stands at Cisco World of Solutions',
  },
  {
    slug: 'motability-scheme-live',
    title: 'Motability Scheme Live',
    cardImage: '/wp-content/uploads/2025/09/MotabilitySchemeLive-1024x576.jpg',
    cardAlt: 'Motability Scheme Live event',
  },
  {
    slug: 'pri-in-person',
    title: 'PRI in Person',
    cardImage: '/wp-content/uploads/2026/03/PRI-in-Person-1-1024x789.jpg',
    cardAlt: 'PRI in Person',
  },
  {
    slug: 'rcog-world-congress-2025',
    title: 'RCOG World Congress 2025',
    cardImage: '/wp-content/uploads/2025/08/RCOG-World-Congress-2025-1-1-1024x576.jpg',
    cardAlt: 'RCOG World Congress',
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
