import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { PRIVACY_POLICY_DATA } from '@/data/policies';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy | Maxx Business Media',
  description:
    'Read the Privacy Policy of Maxx Business Media Pvt. Ltd. (Bengaluru, India) explaining how personal data is collected, protected, and processed across our websites and events.',
  path: '/privacy-policy',
  image: '/images/headder/ourwork.jpg',
  imageAlt: 'Maxx Business Media Privacy Policy',
});

export default function PrivacyPolicyPage() {
  return <PolicyPageTemplate data={PRIVACY_POLICY_DATA} />;
}
