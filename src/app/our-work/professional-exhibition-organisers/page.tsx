import type { Metadata } from 'next';
import WorkServicePageTemplate from '@/components/templates/WorkServicePageTemplate';
import { WORK_SERVICES } from '@/data/work-services';

export const metadata: Metadata = {
  title: 'UK based Professional Exhibition Organisers',
  description:
    'Professional Exhibition Management with a wealth of experience in managing corporate exhibitions with innovative design, seamless delivery and global expertise across major events.',
};

export default function OurWorkProfessionalExhibitionOrganisersPage() {
  return <WorkServicePageTemplate data={WORK_SERVICES['professional-exhibition-organisers']} />;
}
