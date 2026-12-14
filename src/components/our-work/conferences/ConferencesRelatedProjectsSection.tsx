import ProjectGridBlock from '@/components/blocks/ProjectGridBlock';
import { WORK_SERVICES } from '@/data/work-services';

/** Related conference projects grid section for `/our-work/conferences`. */
export default function ConferencesRelatedProjectsSection() {
  return <ProjectGridBlock {...WORK_SERVICES.conferences.relatedProjects} />;
}
