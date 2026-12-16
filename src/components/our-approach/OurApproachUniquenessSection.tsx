import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';
import { CommitmentBlock } from '@/components/blocks/TwoColumnsBlock';
import { OUR_APPROACH_COMMITMENTS } from '@/data/our-approach';

/** Section outlining what makes Maxx Business Media unique and its core client commitments. */
export default function OurApproachUniquenessSection() {
  return (
    <>
      <SingleColumnBlock id="block-6970c47f6749d" backgroundColor="#05010f" pb24>
        <h4>
          <span style={{ color: '#f2c418' }}>Our approach</span>
        </h4>
        <h1>
          <span style={{ color: '#ffffff' }}>
            <strong>What makes us unique?</strong>
          </span>
        </h1>
      </SingleColumnBlock>
      <CommitmentBlock
        id="block-6996ff6cb61b2"
        backgroundColor="#05010f"
        subheading=""
        heading=""
        body={
          <>
            <p>
              We are<span style={{ color: '#f2c418' }}>{' '}honest, transparent, curious</span>{' '}
              – always asking how exhibitions, conferences, live events and industrial media can be
              delivered at the next level. Paired with our industry insight, strategic experience
              and operational agility, the result is measurable commercial impact every time, built
              around your objectives.
            </p>
            <p>
              These are the core principles that define Maxx Business Media, alongside our
              commitment to every exhibitor, sponsor, and partner.
            </p>
            <p>
              We go beyond routine event logistics. Industry partners value us for our integrity,
              deep manufacturing and media understanding, and commitment to doing what creates real
              business value.
            </p>
            <p>
              We ask the right questions and challenge assumptions—because that is how we connect
              the right buyers and decision-makers and deliver outcomes that can be measured.
            </p>
            <p>
              <span style={{ color: '#f2c418' }}>
                It’s all backed by our commitment to our partners: measurable results guaranteed.
              </span>
            </p>
          </>
        }
        cardTitle=""
        cardGlowing={false}
        commitments={OUR_APPROACH_COMMITMENTS}
      />
    </>
  );
}
