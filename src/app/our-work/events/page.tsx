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
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Events & Fitness Fest Expo Live Experiences | Maxx Business Media',
  description:
    'End-to-end corporate events, awards galas, executive seminars, and consumer festivals including Fitness Fest Expo, delivered by Maxx Business Media.',
  path: '/our-work/events',
  image: '/images/headder/Events.jpg',
  imageAlt: 'Maxx Business Media Events',
});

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
