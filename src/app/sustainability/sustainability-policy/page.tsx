import type { Metadata } from 'next';
import PolicyPageTemplate from '@/components/templates/PolicyPageTemplate';
import { SUSTAINABILITY_POLICY_DATA } from '@/data/policies';

export const metadata: Metadata = {
  title: 'Sustainability Policy | Maxx Business Media ',
  description:
    "Maxx Business Media 's full sustainability policy details our commitment to sustainable events and exhibitions.",
};

export default function SustainabilitySustainabilityPolicyPage() {
  return <PolicyPageTemplate data={SUSTAINABILITY_POLICY_DATA} />;
}
