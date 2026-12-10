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
              – always asking how conferences, events and exhibits can be delivered at the next
              level. Paired with our creative insight, strategic experience and faultless agility
              and execution, the result is event excellence every time, built around you.
            </p>
            <p>
              These are the three things that we feel make us unique, along with our promise to all
              of our clients.
            </p>
            <p>
              We are not just about doing what we have been asked to do. Our clients value us for
              our honesty and passion for doing what is right.
            </p>
            <p>
              They like that we question and challenge. That is how we get the right results, and
              we guarantee that they are measurable.
            </p>
            <p>
              <span style={{ color: '#f2c418' }}>
                It’s all backed up by our promise to our clients, measurable results guaranteed.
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
