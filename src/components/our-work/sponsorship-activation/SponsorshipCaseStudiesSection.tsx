import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const SPONSORSHIP_FILTERS = [{ label: 'Sponsorship & Activations', value: 'sponsorship-activation' }];

const SPONSORSHIP_CASE_STUDIES = [
  {
    slug: 'denza-rpo-80th-anniversary-gala',
    title: 'Denza Sponsorship',
    cardImage: '/wp-content/uploads/2026/03/Denza3-1024x789.jpg',
    cardAlt: 'Denza launch event',
  },
  {
    slug: 'sibos-sponsorship',
    title: 'Sibos Sponsorship',
    cardImage: '/wp-content/uploads/2026/03/Sponsorship_4-1024x789.jpg',
    cardAlt: 'Sibos outdoor sponsorship',
  },
  {
    slug: 'cisco-world-of-solutions-sponsorship',
    title: 'Cisco World of Solutions – Sponsorship',
    cardImage: '/wp-content/uploads/2026/03/Cisco_Sponsorship6-1024x789.jpg',
    cardAlt: 'Cisco sponsorship',
  },
  {
    slug: 'later-life-lending-summit-sponsorship',
    title: 'Later Life Lending Summit – Sponsorship',
    cardImage: '/wp-content/uploads/2026/03/LLLS4-1024x789.jpg',
    cardAlt: 'Later Life Lending Summit',
  },
];

/** Filterable sponsorship case studies grid section for `/our-work/sponsorship-activation`. */
export default function SponsorshipCaseStudiesSection() {
  return (
    <WorkGridBlock
      id="block-69c5283fe2838"
      backgroundColor="#05010f"
      description={
        <h2 className="text-center">
          <span style={{ color: '#f2c418' }}>
            <strong>Case studies</strong>
          </span>
        </h2>
      }
      initialCategory="sponsorship-activation"
      filterSectors={[]}
      filters={SPONSORSHIP_FILTERS}
      initialItems={SPONSORSHIP_CASE_STUDIES}
    />
  );
}
