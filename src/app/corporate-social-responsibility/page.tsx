import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { CORPORATE_SOCIAL_RESPONSIBILITY_DATA } from '@/data/policies';

export const metadata: Metadata = {
  title: 'Corporate Social Responsibility - Maxx Business Media ',
  description:
    'Explore Maxx Business Media ’s commitment to sustainability, employee wellbeing, ethical practices and community support.',
};

export default function CorporateSocialResponsibilityPage() {
  return <PolicyPageTemplate data={CORPORATE_SOCIAL_RESPONSIBILITY_DATA} />;
}
