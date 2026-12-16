import ProcessStepsBlock from '@/components/blocks/ProcessStepsBlock';
import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';
import { OUR_APPROACH_PROCESS_STEPS } from '@/data/our-approach';

/** Six-stage proven event delivery process carousel section. */
export default function OurApproachProcessSection() {
  return (
    <>
      <SingleColumnBlock id="block-6970c47f67910" backgroundColor="#262154">
        <h2 className="text-center">
          <strong>
            <span style={{ color: '#f2c418' }}>Our proven process</span>
          </strong>
        </h2>
        <p className="text-center">
          This is our proven process. It’s how we work and applies to everything we do. This is what
          you would experience from working with us. We pride ourselves on our professionalism—it’s
          what reassures our exhibitors, sponsors, and partners and allows them to focus on their
          objectives, without worrying whether their event or media partner will deliver to
          expectation. Our aim is to always deliver above expectations, with clarity and precision
          at every stage.
        </p>
      </SingleColumnBlock>
      <ProcessStepsBlock backgroundColor="#262154" steps={OUR_APPROACH_PROCESS_STEPS} />
    </>
  );
}
