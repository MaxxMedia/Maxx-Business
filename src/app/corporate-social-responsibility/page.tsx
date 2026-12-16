import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { CORPORATE_SOCIAL_RESPONSIBILITY_DATA } from '@/data/policies';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Corporate Social Responsibility | Maxx Business Media',
  description:
    'Explore Maxx Business Media Pvt. Ltd.’s commitment to workplace culture, exhibitor integrity, event safety, environmental responsibility, and community support.',
  path: '/corporate-social-responsibility',
  image: '/images/headder/Events.jpg',
  imageAlt: 'Maxx Business Media Corporate Social Responsibility',
});

export default function CorporateSocialResponsibilityPage() {
  return <PolicyPageTemplate data={CORPORATE_SOCIAL_RESPONSIBILITY_DATA} />;
}
