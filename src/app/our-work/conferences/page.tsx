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

export const metadata: Metadata = {
  title: "UK's leading Professional Conference Organiser",
  description:
    "As the UK's leading Professional Conference Organiser we help businesses, organisations and non-profit organisations increase the value and legacy of their conferences.",
};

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
