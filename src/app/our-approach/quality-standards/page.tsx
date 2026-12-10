import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { QUALITY_STANDARDS_DATA } from '@/data/policies';

export const metadata: Metadata = {
  title: 'Quality Standards - Maxx Business Media ',
  description:
    'Learn how Maxx Business Media  maintains the highest quality standards, ensuring consistency, compliance and excellence across every event, exhibition and experience.',
};

export default function OurApproachQualityStandardsPage() {
  return <PolicyPageTemplate data={QUALITY_STANDARDS_DATA} />;
}
