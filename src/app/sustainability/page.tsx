import type { Metadata } from 'next';
import {
  SustainabilityCommitmentSection,
  SustainabilityGlobalNetworkSection,
  SustainabilityHeroSection,
  SustainabilitySplitSection,
} from '@/components/sustainability';

export const metadata: Metadata = {
  title: 'Sustainability | Maxx Business Media',
  description:
    'Discover how Maxx Business Media delivers responsible, resource-conscious trade exhibitions and conferences across DIEMEX, IndiaMetExpo, and Fitness Fest.',
  openGraph: {
    title: 'Sustainability | Maxx Business Media',
    description:
      'Discover how Maxx Business Media delivers responsible, resource-conscious trade exhibitions and conferences across DIEMEX, IndiaMetExpo, and Fitness Fest.',
    url: '/sustainability',
  },
  twitter: {
    title: 'Sustainability | Maxx Business Media',
    description:
      'Maxx Business Media’s commitment to responsible, resource-efficient exhibitions, conferences, and industry partnerships.',
  },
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
