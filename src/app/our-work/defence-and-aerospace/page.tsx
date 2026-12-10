import type { Metadata } from 'next';
import WorkSectorPageTemplate from '@/components/templates/WorkSectorPageTemplate';
import { WORK_SECTORS } from '@/data/work-sectors';

export const metadata: Metadata = {
  title: 'UK Based Aerospace & Defence Events Agency - Maxx Business Media ',
  description:
    'Award-winning aerospace and defence events agency delivering conferences, exhibitions, air show activations, hospitality programmes and stakeholder engagement worldwide.',
};

export default function OurWorkDefenceAndAerospacePage() {
  return <WorkSectorPageTemplate data={WORK_SECTORS['defence-and-aerospace']} />;
}
