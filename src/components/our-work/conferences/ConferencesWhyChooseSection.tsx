import ButtonBlock from '@/components/blocks/ButtonBlock';
import SingleColumnBlock from '@/components/blocks/SingleColumnBlock';
import ThreeColumnsBlock from '@/components/blocks/ThreeColumnsBlock';
import { WORK_SERVICES } from '@/data/work-services';

/** Why choose Maxx Business Media pillars and CTA section for `/our-work/conferences`. */
export default function ConferencesWhyChooseSection() {
  const { whyChooseHeading, whyChooseColumns, whyChooseCta } = WORK_SERVICES.conferences;
  return (
    <>
      <SingleColumnBlock {...whyChooseHeading} />
      <ThreeColumnsBlock {...whyChooseColumns} />
      <ButtonBlock {...whyChooseCta} />
    </>
  );
}
