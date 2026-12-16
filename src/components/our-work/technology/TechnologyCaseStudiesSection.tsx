import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const TECHNOLOGY_FILTERS = [
  { label: 'All categories', value: 'all' },
  { label: 'Conferences', value: 'conferences' },
  { label: 'Exhibitions', value: 'exhibitions' },
  { label: 'Industrial Media & Publishing', value: 'integrated-live-experiences' },
  { label: 'Sponsorship & Activations', value: 'sponsorship-activation' },
];

const TECHNOLOGY_CASE_STUDIES = [
  {
    slug: 'metrologyupdate-digital-platform',
    title: 'MetrologyUpdate.com – Precision Measurement & Quality Media',
    cardImage: '/images/casestudy/Indusrtial Media/Casestudy4.jpg',
    cardAlt: 'MetrologyUpdate.com Precision Measurement Media',
  },
  {
    slug: 'toolingtrends-metrologyupdate-smart-tech-showcase',
    title: 'ToolingTrends & MetrologyUpdate Smart Tech Showcase',
    cardImage: '/images/casestudy/Exhibition/Casestudy8.jpg',
    cardAlt: 'ToolingTrends and MetrologyUpdate smart technology showcase at DIEMEX and IndiaMetExpo',
  },
  {
    slug: 'indiametexpo-technical-seminars-metrology-theatre',
    title: 'IndiaMetExpo Technical Seminars – Metrology & Quality Theatre',
    cardImage: '/images/casestudy/Conference/Casestudy4.jpg',
    cardAlt: 'IndiaMetExpo Technical Seminars Theatre',
  },
  {
    slug: 'indiametexpo-conference-sponsorship',
    title: 'IndiaMetExpo Conference & Stage Sponsorship',
    cardImage: '/images/casestudy/sponsorship/Casestudy3.jpg',
    cardAlt: 'IndiaMetExpo Conference and Stage Sponsorship',
  },
];

/** Filterable technology case studies grid section for `/our-work/technology`. */
export default function TechnologyCaseStudiesSection() {
  return (
    <WorkGridBlock
      id="block-696e663bd202b"
      backgroundColor="#05010f"
      heading="Industrial Technology & Metrology Case Studies"
      description={
        <p>
          Explore how IndiaMetExpo, DIEMEX, MetrologyUpdate.com and ToolingTrends.com connect
          precision measurement, automation and software innovators with industrial engineers and
          buyers.
        </p>
      }
      initialCategory="all"
      filterSectors={['36']}
      filters={TECHNOLOGY_FILTERS}
      initialItems={TECHNOLOGY_CASE_STUDIES}
    />
  );
}
