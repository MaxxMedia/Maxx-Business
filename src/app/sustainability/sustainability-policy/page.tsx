import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { SUSTAINABILITY_POLICY_DATA } from '@/data/policies';

export const metadata: Metadata = {
  title: 'Sustainability Policy | Maxx Business Media',
  description:
    'Read Maxx Business Media Pvt. Ltd.’s Sustainability Policy detailing reusable exhibition practices, digital-first B2B publishing, and responsible venue and supplier partnerships.',
  openGraph: {
    title: 'Sustainability Policy | Maxx Business Media',
    description:
      'Maxx Business Media Pvt. Ltd.’s practical commitments to modular booth reuse, digital-first B2B publishing, and responsible event operations.',
    url: '/sustainability/sustainability-policy',
  },
  twitter: {
    title: 'Sustainability Policy | Maxx Business Media',
    description:
      'Sustainability Policy for Maxx Business Media’s exhibitions, conferences, and industrial media.',
  },
};

export default function SustainabilitySustainabilityPolicyPage() {
  return <PolicyPageTemplate data={SUSTAINABILITY_POLICY_DATA} />;
}
