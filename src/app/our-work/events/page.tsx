import type { Metadata } from 'next';
import {
  EventsCapabilitiesSection,
  EventsCaseStudiesSection,
  EventsFaqSection,
  EventsHeroSection,
  EventsHighlightsSection,
  EventsIntroSection,
  EventsLogoCarouselSection,
  EventsRelatedProjectsSection,
  EventsWhyChooseSection,
} from '@/components/our-work/events';

export const metadata: Metadata = {
  title: 'Professional Event Management & Live Experiences | Maxx Business Media',
  description:
    'End-to-end corporate events, awards galas, executive seminars, and consumer festivals including Fitness Fest Expo, delivered by Maxx Business Media.',
  openGraph: {
    title: 'Professional Event Management & Live Experiences | Maxx Business Media',
    description:
      'End-to-end corporate events, awards galas, executive seminars, and consumer festivals including Fitness Fest Expo.',
    url: '/our-work/events',
    images: [{ url: '/images/headder/Events.jpg', alt: 'Maxx Business Media Events' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Professional Event Management & Live Experiences | Maxx Business Media',
    description:
      'Corporate events, industry galas, and public festivals including Fitness Fest Expo by Maxx Business Media.',
    images: ['/images/headder/Events.jpg'],
  },
};

export default function OurWorkEventsPage() {
  return (
    <main>
      <EventsHeroSection />
      <EventsIntroSection />
      <EventsCapabilitiesSection />
      <EventsCaseStudiesSection />
      <EventsWhyChooseSection />
      <EventsHighlightsSection />
      <EventsFaqSection />
      <EventsRelatedProjectsSection />
      <EventsLogoCarouselSection />
    </main>
  );
}
