import type { Metadata } from 'next';
import {
  SponsorshipCapabilitiesSection,
  SponsorshipCaseStudiesSection,
  SponsorshipFaqSection,
  SponsorshipHeroSection,
  SponsorshipHighlightsSection,
  SponsorshipIntroSection,
  SponsorshipLogoCarouselSection,
  SponsorshipRelatedProjectsSection,
  SponsorshipWhyChooseSection,
} from '@/components/our-work/sponsorship-activation';

export const metadata: Metadata = {
  title: 'Event Sponsorship Activation & Brand Experiences | Maxx Business Media ',
  description:
    'See how Maxx Business Media  brings sponsorships to life with innovative event strategies, experiential marketing and creative content that connects brands and people.',
};

export default function OurWorkSponsorshipActivationPage() {
  return (
    <main>
      <SponsorshipHeroSection />
      <SponsorshipIntroSection />
      <SponsorshipCapabilitiesSection />
      <SponsorshipCaseStudiesSection />
      <SponsorshipWhyChooseSection />
      <SponsorshipHighlightsSection />
      <SponsorshipFaqSection />
      <SponsorshipRelatedProjectsSection />
      <SponsorshipLogoCarouselSection />
    </main>
  );
}
