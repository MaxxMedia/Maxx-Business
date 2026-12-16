import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { COOKIE_POLICY_DATA } from '@/data/policies';

export const metadata: Metadata = {
  title: 'Cookie Policy | Maxx Business Media',
  description:
    'Learn how Maxx Business Media Pvt. Ltd. uses essential and preference cookies on www.maxxmedia.in to support website security, performance, and user preferences.',
  openGraph: {
    title: 'Cookie Policy | Maxx Business Media',
    description:
      'Learn how Maxx Business Media Pvt. Ltd. uses essential and preference cookies on www.maxxmedia.in.',
    url: '/cookie-policy',
  },
  twitter: {
    title: 'Cookie Policy | Maxx Business Media',
    description:
      'Cookie Policy for www.maxxmedia.in operated by Maxx Business Media Pvt. Ltd.',
  },
};

export default function CookiePolicyPage() {
  return <PolicyPageTemplate data={COOKIE_POLICY_DATA} />;
}
