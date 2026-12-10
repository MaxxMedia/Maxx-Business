import type { Metadata } from 'next';
import WorkSectorPageTemplate from '@/components/templates/WorkSectorPageTemplate';
import { WORK_SECTORS } from '@/data/work-sectors';

export const metadata: Metadata = {
  title: 'Tech Event Agency',
  description:
    'Technology Event Agency delivering conferences, seminars and exhibitions for global tech brands. We create engaging events that drive impact and results.',
};

export default function OurWorkTechnologyPage() {
  return <WorkSectorPageTemplate data={WORK_SECTORS.technology} />;
}
