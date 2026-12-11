import AwardsCarouselBlock from '@/components/blocks/AwardsCarouselBlock';
import { OUR_APPROACH_AWARDS } from '@/data/our-approach';

/** Global industry awards carousel on the Our Approach page. */
export default function OurApproachAwardsSection() {
  return (
    <AwardsCarouselBlock
      id="block-69666f4d8cf5d"
      backgroundColor="#05010f"
      headerChildren={
        <>
          <h1>
            {/* <span style={{ color: '#ffffff' }}>Our awards</span> */}
          </h1>
          <p>
          
          </p>
        </>
      }
      awards={OUR_APPROACH_AWARDS}
      cta={{ label: 'View more awards', href: '/our-awards' }}
    />
  );
}
