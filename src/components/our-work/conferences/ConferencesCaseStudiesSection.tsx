import WorkGridBlock from '@/components/blocks/WorkGridBlock';
import { WORK_SERVICES } from '@/data/work-services';

/** Filterable conference case studies grid section for `/our-work/conferences`. */
export default function ConferencesCaseStudiesSection() {
  return <WorkGridBlock {...WORK_SERVICES.conferences.workGrid} />;
}
