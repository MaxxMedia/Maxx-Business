import type { Metadata } from 'next';
import {
  ConferencesCapabilitiesSection,
  ConferencesCaseStudiesSection,
  ConferencesFaqSection,
  ConferencesHeroSection,
  ConferencesHighlightsSection,
  ConferencesIntroSection,
  ConferencesLogoCarouselSection,
  ConferencesRelatedProjectsSection,
  ConferencesWhyChooseSection,
} from '@/components/our-work/conferences';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Conferences & Technical Summits | Maxx Business Media',
  description:
    'Maxx Business Media organises B2B conferences, technical summits, and industry forums across manufacturing, tooling, metrology, and wellness in India.',
  path: '/our-work/conferences',
  image: '/images/headder/Conference.jpg',
  imageAlt: 'Maxx Business Media Conferences',
});

export default function OurWorkConferencesPage() {
  return (
    <main>
      <ConferencesHeroSection />
      <ConferencesIntroSection />
      <ConferencesCapabilitiesSection />
      <ConferencesCaseStudiesSection />
      <ConferencesWhyChooseSection />
      <ConferencesHighlightsSection />
      <ConferencesFaqSection />
      <ConferencesRelatedProjectsSection />
      <ConferencesLogoCarouselSection />
    </main>
  );
}
