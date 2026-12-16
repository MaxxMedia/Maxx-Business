import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { PRIVACY_POLICY_DATA } from '@/data/policies';

export const metadata: Metadata = {
  title: 'Privacy Policy | Maxx Business Media',
  description:
    'Read the Privacy Policy of Maxx Business Media Pvt. Ltd. (Bengaluru, India) explaining how personal data is collected, protected, and processed across our websites and events.',
  openGraph: {
    title: 'Privacy Policy | Maxx Business Media',
    description:
      'Learn how Maxx Business Media Pvt. Ltd. collects, protects, and processes personal data across our websites, exhibitions, conferences, and publications.',
    url: '/privacy-policy',
  },
  twitter: {
    title: 'Privacy Policy | Maxx Business Media',
    description:
      'Privacy Policy for Maxx Business Media Pvt. Ltd., covering www.maxxmedia.in and our exhibitions, conferences, and media platforms.',
  },
};

export default function PrivacyPolicyPage() {
  return <PolicyPageTemplate data={PRIVACY_POLICY_DATA} />;
}
