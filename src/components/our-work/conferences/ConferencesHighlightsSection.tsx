import TwoColumnContentMedia from '@/components/blocks/TwoColumnContentMedia';
import { WORK_SERVICES } from '@/data/work-services';

/** Split highlights list and conference media section for `/our-work/conferences`. */
export default function ConferencesHighlightsSection() {
  return <TwoColumnContentMedia {...WORK_SERVICES.conferences.highlights} />;
}
