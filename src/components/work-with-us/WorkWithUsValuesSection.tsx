import ServiceGridBlock from '@/components/blocks/ServiceGridBlock';
import { WORK_WITH_US_VALUES } from '@/data/work-with-us';

/** Grid of Maxx Business Media's five company values plus vacancy CTA card. */
export default function WorkWithUsValuesSection() {
  return (
    <ServiceGridBlock
      id="block-6980d106d3d5b"
      backgroundColor="#05010f"
      heading="Our values and culture"
      intro={
        <>
          <p>
            <span style={{ color: '#e6e6e7' }}>
              Our people live and breathe our core values every day, shaping the positive,
              collaborative culture that makes Maxx Business Media  such a great place to work.
            </span>
          </p>
        </>
      }
      items={WORK_WITH_US_VALUES}
    />
  );
}
