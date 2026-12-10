import type { Metadata } from 'next';
import WorkServicePageTemplate from '@/components/templates/WorkServicePageTemplate';
import { WORK_SERVICES } from '@/data/work-services';

export const metadata: Metadata = {
  title: 'Professional Events Organisers',
  description:
    "The UK's leading Professional Event Organisers and Event Management team that allows you to focus on your business. Allow Maxx Business Media  to manage your events in London and across the UK",
};

export default function OurWorkEventsPage() {
  return <WorkServicePageTemplate data={WORK_SERVICES.events} />;
}
