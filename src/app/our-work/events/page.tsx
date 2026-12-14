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
  title: 'Professional Events Organisers',
  description:
    "The UK's leading Professional Event Organisers and Event Management team that allows you to focus on your business. Allow Maxx Business Media  to manage your events in London and across the UK",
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
