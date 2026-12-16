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
    slug: 'jabra-at-integrated-systems-europe-ise',
    title: 'Jabra at Integrated Systems Europe (ISE)',
    cardImage: '/wp-content/uploads/2026/04/Jabra-3-1024x789.jpg',
    cardAlt: 'Jabra exhibition stand',
  },
  {
    slug: 'cisco-world-of-solutions-live-theatres',
    title: 'Cisco World of Solutions – Live Theatres',
    cardImage: '/wp-content/uploads/2026/03/Cisco-Theatres-6-1024x789.jpg',
    cardAlt: 'Cisco Event Theatres',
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
      heading="Technology Events Agency"
      description={
        <p>
          Our work in the technology sector turns complex products, ecosystems and communities into
          human-first experiences that inform, energise and scale. These projects demonstrate how
          we help tech brands connect with developers, partners and customers through clear
          storytelling and seamless digital integration.
        </p>
      }
      initialCategory="all"
      filterSectors={['36']}
      filters={TECHNOLOGY_FILTERS}
      initialItems={TECHNOLOGY_CASE_STUDIES}
    />
  );
}
