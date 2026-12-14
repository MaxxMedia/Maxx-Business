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
    slug: 'cisco-live-world-of-solutions',
    title: 'Cisco Live World of Solutions',
    cardImage: '/wp-content/uploads/2026/03/Cisco-Live-World-of-Solutions-7-1024x789.jpg',
    cardAlt: 'Exhibition stands at Cisco World of Solutions',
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
    slug: 'cisco-world-of-solutions-sponsorship',
    title: 'Cisco World of Solutions – Sponsorship',
    cardImage: '/wp-content/uploads/2026/03/Cisco_Sponsorship6-1024x789.jpg',
    cardAlt: 'Cisco sponsorship',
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
