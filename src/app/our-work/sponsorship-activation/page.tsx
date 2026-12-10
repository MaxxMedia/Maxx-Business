import type { Metadata } from 'next';
import WorkServicePageTemplate from '@/components/templates/WorkServicePageTemplate';
import { WORK_SERVICES } from '@/data/work-services';

export const metadata: Metadata = {
  title: 'Event Sponsorship Activation & Brand Experiences | Maxx Business Media ',
  description:
    'See how Maxx Business Media  brings sponsorships to life with innovative event strategies, experiential marketing and creative content that connects brands and people.',
};

export default function OurWorkSponsorshipActivationPage() {
  return <WorkServicePageTemplate data={WORK_SERVICES['sponsorship-activation']} />;
}
