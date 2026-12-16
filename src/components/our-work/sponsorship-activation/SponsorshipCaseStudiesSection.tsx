import WorkGridBlock from '@/components/blocks/WorkGridBlock';

const SPONSORSHIP_FILTERS = [{ label: 'Sponsorship & Activations', value: 'sponsorship-activation' }];

const SPONSORSHIP_CASE_STUDIES = [
  {
    slug: 'diemex-title-sponsorship',
    title: 'DIEMEX Title & Presenting Exhibition Sponsorship',
    cardImage: '/images/casestudy/sponsorship/Casestudy1.jpg',
    cardAlt: 'DIEMEX Title and Presenting Sponsorship',
  },
  {
    slug: 'diemex-outdoor-venue-branding',
    title: 'DIEMEX Outdoor, Registration & Venue Brand Activation',
    cardImage: '/images/casestudy/sponsorship/Casestudy2.jpg',
    cardAlt: 'DIEMEX Venue and Registration Brand Activation',
  },
  {
    slug: 'indiametexpo-conference-sponsorship',
    title: 'IndiaMetExpo Conference & Stage Sponsorship',
    cardImage: '/images/casestudy/sponsorship/Casestudy3.jpg',
    cardAlt: 'IndiaMetExpo Conference and Stage Sponsorship',
  },
  {
    slug: 'indiametexpo-brand-partnerships',
    title: 'IndiaMetExpo & Industrial Media Brand Partnerships',
    cardImage: '/images/casestudy/sponsorship/Casestudy4.jpg',
    cardAlt: 'IndiaMetExpo Exhibition Booth and Brand Partnerships',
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
