import CoreValuesBlock from '@/components/blocks/CoreValuesBlock';
import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';
import TwoColumnsBlock from '@/components/blocks/TwoColumnsBlock';
import { OUR_APPROACH_CORE_VALUES } from '@/data/our-approach';

/** Client understanding narrative paired with the five core delivery principles. */
export default function OurApproachValuesSection() {
  return (
    <>
      <SingleColumnBlock id="block-697202b7d7771" backgroundColor="#05010f" pb24>
        <h2 className="text-center">
          <span style={{ color: '#ffffff' }}>We understand what’s important to you</span>
        </h2>
      </SingleColumnBlock>
      <TwoColumnsBlock
        id="block-697202b7d7d06"
        backgroundColor="#05010f"
        leftChildren={
          <>
            <p>
              At Maxx Business Media , we believe that great delivery starts with understanding —
              not assumptions. While selecting the right talent matters, it’s our collective
              approach, behaviours and mindset that shape strong relationships and successful
              outcomes.
            </p>
            <p>
              We take the time to understand your business, your customers and the wider context of
              your objectives. Without this insight, it’s impossible to build teams with the skills,
              consistency and depth required to deliver with confidence.
            </p>
          </>
        }
        rightChildren={
          <>
            <p>
              Every client benefits from a clear account structure, transparent communication and
              built-in quality assurance, supported by senior oversight and proven processes.
            </p>
            <p>
              With these foundations in place, we focus on what matters most: delivering with care,
              clarity and momentum.
            </p>
          </>
        }
      />
      <CoreValuesBlock
        id="block-6980b113ee6a0"
        backgroundColor="#05010f"
        items={OUR_APPROACH_CORE_VALUES}
      />
    </>
  );
}
