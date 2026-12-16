import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const DEFENCE_FILTERS = [
  { label: 'All categories', value: 'all' },
  { label: 'Events', value: 'events' },
  { label: 'Exhibitions', value: 'exhibitions' },
];

const DEFENCE_CASE_STUDIES = [
  {
    slug: 'diemex-international-die-mould-exhibition',
    title: 'DIEMEX – International Die & Mould Exhibition',
    cardImage: '/images/casestudy/Exhibition/Casestudy1.jpg',
    cardAlt: 'DIEMEX International Die and Mould Exhibition stage presentation',
  },
  {
    slug: 'indiametexpo-diemex-executive-industry-seminar',
    title: 'IndiaMetExpo & DIEMEX Executive Industry Seminar',
    cardImage: '/images/casestudy/Events/Casestudy5.jpg',
    cardAlt: 'Industry leaders attending an executive seminar at IndiaMetExpo and DIEMEX',
  },
  {
    slug: 'indiametexpo-precision-metrology-measurement-expo',
    title: 'IndiaMetExpo – Precision Metrology & Measurement Expo',
    cardImage: '/images/casestudy/Exhibition/Casestudy2.jpg',
    cardAlt: 'IndiaMetExpo precision metrology, coordinate measurement and calibration showcase',
  },
  {
    slug: 'diemex-vip-exhibitor-networking-evening',
    title: 'DIEMEX VIP & Exhibitor Networking Evening',
    cardImage: '/images/casestudy/Events/Casestudy3.jpg',
    cardAlt: 'DIEMEX VIP and exhibitor evening networking programme',
  },
];

/** Filterable aerospace and defence case studies grid section for `/our-work/defence-and-aerospace`. */
export default function DefenceCaseStudiesSection() {
  return (
    <WorkGridBlock
      id="block-6a7ed8ce0a5cd"
      backgroundColor="#05010f"
      heading="Aerospace & Defence Supply Chain Showcases"
      description={
        <p>
          Explore how Maxx Business Media brings together high-precision tooling manufacturers,
          coordinate metrology providers and engineering leaders through DIEMEX, IndiaMetExpo and
          executive B2B forums.
        </p>
      }
      initialCategory="all"
      filterSectors={['37']}
      filters={DEFENCE_FILTERS}
      initialItems={DEFENCE_CASE_STUDIES}
    />
  );
}
