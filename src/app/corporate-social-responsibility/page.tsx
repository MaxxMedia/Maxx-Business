import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { CORPORATE_SOCIAL_RESPONSIBILITY_DATA } from '@/data/policies';

export const metadata: Metadata = {
  title: 'Corporate Social Responsibility | Maxx Business Media',
  description:
    'Explore Maxx Business Media Pvt. Ltd.’s commitment to workplace culture, exhibitor integrity, event safety, environmental responsibility, and community support.',
  openGraph: {
    title: 'Corporate Social Responsibility | Maxx Business Media',
    description:
      'Explore Maxx Business Media Pvt. Ltd.’s commitment to people, ethical supplier partnerships, event safety, sustainability, and community engagement.',
    url: '/corporate-social-responsibility',
  },
  twitter: {
    title: 'Corporate Social Responsibility | Maxx Business Media',
    description:
      'CSR commitments of Maxx Business Media Pvt. Ltd. across exhibitions, conferences, and industrial media.',
  },
};

export default function CorporateSocialResponsibilityPage() {
  return <PolicyPageTemplate data={CORPORATE_SOCIAL_RESPONSIBILITY_DATA} />;
}
