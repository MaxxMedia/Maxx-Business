import type { Metadata } from 'next';
import WorkSectorPageTemplate from '@/components/templates/WorkSectorPageTemplate';
import { WORK_SECTORS } from '@/data/work-sectors';

export const metadata: Metadata = {
  title: 'Financial Services Event Management',
  description:
    'Expert Financial Services Event Management for conferences, seminars and exhibitions. We help financial firms of all sizes deliver high-impact events.',
};

export default function OurWorkFinancialServicesPage() {
  return <WorkSectorPageTemplate data={WORK_SECTORS['financial-services']} />;
}
