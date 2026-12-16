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
  title: 'Industrial Media & Publishing | Maxx Business Media',
  description:
    'B2B industrial publishing, print and digital magazines, and industry portals including ToolingTrends.com and MetrologyUpdate.com by Maxx Business Media.',
  openGraph: {
    title: 'Industrial Media & Publishing | Maxx Business Media',
    description:
      'B2B industrial publishing, print and digital magazines, and portals including ToolingTrends.com and MetrologyUpdate.com.',
    url: '/our-work/integrated-live-experiences',
    images: [{ url: '/images/headder/Industral.jpg', alt: 'Maxx Business Media Industrial Media and Publishing' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industrial Media & Publishing | Maxx Business Media',
    description:
      'B2B industrial media, print magazines, ToolingTrends.com, and MetrologyUpdate.com by Maxx Business Media.',
    images: ['/images/headder/Industral.jpg'],
  },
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
