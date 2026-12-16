import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const PHARMACEUTICAL_FILTERS = [
  { label: 'All categories', value: 'all' },
  { label: 'Exhibitions', value: 'exhibitions' },
  { label: 'Industrial Media & Publishing', value: 'integrated-live-experiences' },
];

const PHARMACEUTICAL_CASE_STUDIES = [
  {
    slug: 'diemex-smart-manufacturing-automation-showcase',
    title: 'DIEMEX Smart Manufacturing & Automation Showcase',
    cardImage: '/images/casestudy/Exhibition/Casestudy3.jpg',
    cardAlt: 'DIEMEX Smart Manufacturing and CNC Automation Showcase',
  },
  {
    slug: 'indiametexpo-media-campaigns',
    title: 'IndiaMetExpo Integrated B2B Media & Audience Campaigns',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy7.jpg',
    cardAlt: 'IndiaMetExpo Integrated B2B Media Campaigns',
  },
  {
    slug: 'indiametexpo-optical-inspection-testing-showcase',
    title: 'IndiaMetExpo Optical Inspection & Testing Showcase',
    cardImage: '/images/casestudy/Exhibition/Casestudy10.jpg',
    cardAlt: 'IndiaMetExpo non-contact optical inspection and testing showcase',
  },
];

/** Filterable medical and pharma tooling case studies grid section for `/our-work/pharmaceutical`. */
export default function PharmaceuticalCaseStudiesSection() {
  return (
    <WorkGridBlock
      id="block-696e663bd202b"
      backgroundColor="#05010f"
      heading="Medical & Pharma Tooling Showcases"
      description={
        <p>
          Explore how Maxx Business Media showcases automated precision moulding, non-contact
          optical inspection and targeted industrial media campaigns serving medical device and
          pharmaceutical manufacturing.
        </p>
      }
      initialCategory="all"
      filterSectors={['33']}
      filters={PHARMACEUTICAL_FILTERS}
      initialItems={PHARMACEUTICAL_CASE_STUDIES}
    />
  );
}
