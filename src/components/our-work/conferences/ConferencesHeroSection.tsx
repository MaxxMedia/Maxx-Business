import DisplayText from '@/components/blocks/DisplayText';
import HeroBanner from '@/components/blocks/HeroBanner';
import { WORK_SERVICES } from '@/data/work-services';

/** Hero banner and display heading section for `/our-work/conferences`. */
export default function ConferencesHeroSection() {
  const { hero, displayText } = WORK_SERVICES.conferences;
  return (
    <>
      <HeroBanner {...hero} />
      <DisplayText {...displayText} />
    </>
  );
}
