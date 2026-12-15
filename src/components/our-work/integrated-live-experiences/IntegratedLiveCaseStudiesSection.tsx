import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const INTEGRATED_LIVE_FILTERS = [
  { label: 'Industrial Media & Publishing', value: 'integrated-live-experiences' },
];

const INTEGRATED_LIVE_CASE_STUDIES = [
  {
    slug: 'sibos',
    title: 'Die and Mould',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy1.jpg',
    cardAlt: '',
  },
  {
    slug: 'swift-stand-at-sibos',
    title: 'Die and Mould',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy2.jpg',
    cardAlt: 'Swift stand at Sibos',
  },
  {
    slug: 'sibos-frankfurt',
    title: 'Die and Mould',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy3.jpg',
    cardAlt: 'Sibos exhibitor stage',
  },
  {
    slug: 'cisco-live-world-of-solutions',
    title: 'Die and Mould',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy4.jpg',
    cardAlt: 'Exhibition stands at Cisco World of Solutions',
  },
  {
    slug: 'motability-scheme-live',
    title: 'Die and Mould',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy5.jpg',
    cardAlt: 'Motability Scheme Live event',
  },
  {
    slug: 'pri-in-person',
    title: 'Die and Mould',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy6.jpg',
    cardAlt: 'PRI in Person',
  },
  {
    slug: 'rcog-world-congress-2025',
    title: 'Die and Mould',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy7.jpg',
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
