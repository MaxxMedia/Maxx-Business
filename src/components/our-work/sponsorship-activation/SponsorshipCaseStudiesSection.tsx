import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const SPONSORSHIP_FILTERS = [{ label: 'Sponsorship & Activations', value: 'sponsorship-activation' }];

const SPONSORSHIP_CASE_STUDIES = [
  {
    slug: 'denza-rpo-80th-anniversary-gala',
    title: 'Diemex Exhibition Sponsorship',
    cardImage: '/images/casestudy/sponsorship/Casestudy1.jpg',
    cardAlt: 'Denza launch event',
  },
  {
    slug: 'sibos-sponsorship',
    title: 'Diemex Exhibition Sponsorship',
    cardImage: '/images/casestudy/sponsorship/Casestudy2.jpg',
    cardAlt: 'Sibos outdoor sponsorship',
  },
  {
    slug: 'cisco-world-of-solutions-sponsorship',
    title: 'Indiametal Exhibition Sponsorship',
    cardImage: '/images/casestudy/sponsorship/Casestudy3.jpg',
    cardAlt: 'Cisco sponsorship',
  },
  {
    slug: 'later-life-lending-summit-sponsorship',
    title: 'Indiametal Exhibition Sponsorship',
    cardImage: '/images/casestudy/sponsorship/Casestudy4.jpg',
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
