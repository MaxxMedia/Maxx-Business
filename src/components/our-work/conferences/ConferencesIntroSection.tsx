import TwoColumnsBlock from '@/components/blocks/TwoColumnsBlock';
import { WORK_SERVICES } from '@/data/work-services';

/** Two-column introduction section for `/our-work/conferences`. */
export default function ConferencesIntroSection() {
  return <TwoColumnsBlock {...WORK_SERVICES.conferences.introColumns} />;
}
