import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { PRIVACY_POLICY_DATA } from '@/data/policies';

export const metadata: Metadata = {
  title: 'Privacy Policy - Maxx Business Media ',
  description:
    'Rapier Design Ltd (Maxx Business Media ), registered in England: No. 2245988, is based at Rapier House, 4-6 Crane Mead Business Park, Ware. SG12 9PW...',
};

export default function PrivacyPolicyPage() {
  return <PolicyPageTemplate data={PRIVACY_POLICY_DATA} />;
}
