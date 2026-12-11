import type { Metadata } from 'next';
import WorkServicePageTemplate from '@/components/templates/WorkServicePageTemplate';
import { WORK_SERVICES } from '@/data/work-services';

export const metadata: Metadata = {
  title: 'Industrial Media & Publishing | Maxx Business Media ',
  description:
    'Discover how Maxx Business Media  creates integrated experiences that connect brands with audiences through seamless, multi-channel marketing and communications.',
};

export default function OurWorkIntegratedLiveExperiencesPage() {
  return <WorkServicePageTemplate data={WORK_SERVICES['integrated-live-experiences']} />;
}
