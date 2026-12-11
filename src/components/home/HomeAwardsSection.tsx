import AwardsCarouselBlock from '@/components/blocks/AwardsCarouselBlock';
import { HOME_AWARDS } from '@/data/home';

/** Industry awards carousel highlighting Maxx Business Media recognition. */
export default function HomeAwardsSection() {
  return (
    <AwardsCarouselBlock
      id="block-69666f4d8cf5d"
      backgroundColor="#05010f"
      headerChildren={
        <>
          <h2>
            <span style={{ color: '#ffffff' }}>
              <strong>Our Commitment to Excellence</strong>
            </span>
          </h2>
          <p>
            We are driven by a passion for bringing industries and communities together through
            professionally organised exhibitions, conferences and festivals that create meaningful
            connections and business opportunities.
          </p>
        </>
      }
      awards={HOME_AWARDS}
      // cta={{ label: 'View more awards', href: '/our-awards' }}
    />
  );
}
