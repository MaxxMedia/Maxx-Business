import type { Metadata } from 'next';
import {
  SustainabilityCommitmentSection,
  SustainabilityGlobalNetworkSection,
  SustainabilityHeroSection,
  SustainabilitySplitSection,
} from '@/components/sustainability';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Sustainability | Responsible Exhibitions & Events | Maxx Business Media',
  description:
    'Discover how Maxx Business Media delivers responsible, resource-conscious trade exhibitions and conferences across DIEMEX, IndiaMetExpo, and Fitness Fest.',
  path: '/sustainability',
  image: '/images/who-we-are/sus.png',
  imageAlt: 'Sustainability at Maxx Business Media',
});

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
