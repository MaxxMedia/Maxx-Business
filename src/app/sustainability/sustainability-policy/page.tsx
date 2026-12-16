import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { SUSTAINABILITY_POLICY_DATA } from '@/data/policies';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Sustainability Policy | Maxx Business Media',
  description:
    'Read Maxx Business Media Pvt. Ltd.’s Sustainability Policy detailing reusable exhibition practices, digital-first B2B publishing, and responsible venue and supplier partnerships.',
  path: '/sustainability/sustainability-policy',
  image: '/images/headder/ourwork.jpg',
  imageAlt: 'Maxx Business Media Sustainability Policy',
});

export default function SustainabilitySustainabilityPolicyPage() {
  return <PolicyPageTemplate data={SUSTAINABILITY_POLICY_DATA} />;
}
