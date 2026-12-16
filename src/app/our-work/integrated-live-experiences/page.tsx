import type { Metadata } from 'next';
import {
  IntegratedLiveCapabilitiesSection,
  IntegratedLiveCaseStudiesSection,
  IntegratedLiveFaqSection,
  IntegratedLiveHeroSection,
  IntegratedLiveHighlightsSection,
  IntegratedLiveIntroSection,
  IntegratedLiveLogoCarouselSection,
  IntegratedLiveRelatedProjectsSection,
  IntegratedLiveWhyChooseSection,
} from '@/components/our-work/integrated-live-experiences';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Industrial Media & Publishing (ToolingTrends & MetrologyUpdate) | Maxx Business Media',
  description:
    'B2B industrial publishing, print and digital magazines, and industry portals including ToolingTrends.com and MetrologyUpdate.com by Maxx Business Media.',
  path: '/our-work/integrated-live-experiences',
  image: '/images/headder/Industral.jpg',
  imageAlt: 'Maxx Business Media Industrial Media and Publishing',
});

export default function OurWorkIntegratedLiveExperiencesPage() {
  return (
    <main>
      <IntegratedLiveHeroSection />
      <IntegratedLiveIntroSection />
      <IntegratedLiveCapabilitiesSection />
      <IntegratedLiveCaseStudiesSection />
      <IntegratedLiveWhyChooseSection />
      <IntegratedLiveHighlightsSection />
      <IntegratedLiveFaqSection />
      <IntegratedLiveRelatedProjectsSection />
      <IntegratedLiveLogoCarouselSection />
    </main>
  );
}
