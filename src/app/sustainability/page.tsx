import type { Metadata } from 'next';
import {
  SustainabilityCommitmentSection,
  SustainabilityGlobalNetworkSection,
  SustainabilityHeroSection,
  SustainabilitySplitSection,
} from '@/components/sustainability';

export const metadata: Metadata = {
  title: "Sustainability | Maxx Business Media 's approach to sustainability",
  description:
    'Maxx Business Media  delivers sustainable events with measurable impact through responsible, ethical and environmentally focused practices.',
};

export default function SustainabilityPage() {
  return (
    <main>
      <SustainabilityHeroSection />
      <SustainabilityCommitmentSection />
      <SustainabilitySplitSection />
      <SustainabilityGlobalNetworkSection />
    </main>
  );
}
