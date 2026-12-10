import type { Metadata } from 'next';
import WorkSectorPageTemplate from '@/components/templates/WorkSectorPageTemplate';
import { WORK_SECTORS } from '@/data/work-sectors';

export const metadata: Metadata = {
  title: 'UK Based Automotive Events Agency',
  description:
    'Maxx Business Media  are the UK’s leading Automotive Event Agency, helping car manufacturers increase their value in Conferences and Exhibitions in London and the UK',
};

export default function OurWorkAutomotivePage() {
  return <WorkSectorPageTemplate data={WORK_SECTORS.automotive} />;
}
