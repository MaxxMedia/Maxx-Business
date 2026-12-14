import FaqAccordionBlock from '@/components/blocks/FaqAccordionBlock';
import { WORK_SERVICES } from '@/data/work-services';

/** Frequently asked questions accordion section for `/our-work/conferences`. */
export default function ConferencesFaqSection() {
  return <FaqAccordionBlock {...WORK_SERVICES.conferences.faq} />;
}
