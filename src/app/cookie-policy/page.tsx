import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { COOKIE_POLICY_DATA } from '@/data/policies';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Cookie Policy | Maxx Business Media',
  description:
    'Learn how Maxx Business Media Pvt. Ltd. uses essential and preference cookies on www.maxxmedia.in to support website security, performance, and user preferences.',
  path: '/cookie-policy',
  image: '/images/headder/Events.jpg',
  imageAlt: 'Maxx Business Media Cookie Policy',
});

export default function CookiePolicyPage() {
  return <PolicyPageTemplate data={COOKIE_POLICY_DATA} />;
}
