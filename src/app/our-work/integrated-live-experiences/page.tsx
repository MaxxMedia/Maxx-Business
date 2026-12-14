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

export const metadata: Metadata = {
  title: 'Industrial Media & Publishing | Maxx Business Media ',
  description:
    'Discover how Maxx Business Media  creates integrated experiences that connect brands with audiences through seamless, multi-channel marketing and communications.',
};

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
