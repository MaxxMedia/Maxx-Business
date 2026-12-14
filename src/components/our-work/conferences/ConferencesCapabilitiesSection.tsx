import StackedCardsBlock from '@/components/blocks/StackedCardsBlock';
import { WORK_SERVICES } from '@/data/work-services';

/** Stacked conference capability panels section for `/our-work/conferences`. */
export default function ConferencesCapabilitiesSection() {
  return <StackedCardsBlock {...WORK_SERVICES.conferences.stackedCards} />;
}
