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
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Sponsorship & Brand Partnerships | Maxx Business Media',
  description:
    'Strategic sponsorship programmes, title partnerships, and on-ground brand activations across DIEMEX, IndiaMetExpo, Fitness Fest, and Maxx industrial media.',
  path: '/our-work/sponsorship-activation',
  image: '/images/headder/sponsorship.jpg',
  imageAlt: 'Maxx Business Media Sponsorship and Brand Partnerships',
});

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
