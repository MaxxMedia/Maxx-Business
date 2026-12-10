import type { Metadata } from 'next';
import WorkSectorPageTemplate from '@/components/templates/WorkSectorPageTemplate';
import { WORK_SECTORS } from '@/data/work-sectors';

export const metadata: Metadata = {
  title: 'Pharma Conference Organiser',
  description:
    'Pharma Conference Organiser delivering medical and pharmaceutical conferences, seminars and events for global life sciences organisations.',
};

export default function OurWorkPharmaceuticalPage() {
  return <WorkSectorPageTemplate data={WORK_SECTORS.pharmaceutical} />;
}
