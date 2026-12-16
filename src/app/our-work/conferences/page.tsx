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
  title: 'Professional Conference Organisers | Maxx Business Media',
  description:
    'Maxx Business Media organises B2B conferences, technical summits, and industry forums across manufacturing, tooling, metrology, and wellness in India.',
  openGraph: {
    title: 'Professional Conference Organisers | Maxx Business Media',
    description:
      'Maxx Business Media organises B2B conferences, technical summits, and industry forums across manufacturing, tooling, metrology, and wellness.',
    url: '/our-work/conferences',
    images: [{ url: '/images/headder/Conference.jpg', alt: 'Maxx Business Media Conferences' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Professional Conference Organisers | Maxx Business Media',
    description:
      'Industry-focused conferences, technical summits, and business forums organised by Maxx Business Media.',
    images: ['/images/headder/Conference.jpg'],
  },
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
