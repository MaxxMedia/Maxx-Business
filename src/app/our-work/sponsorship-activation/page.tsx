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
  title: 'Sponsorship & Brand Partnerships | Maxx Business Media',
  description:
    'Strategic sponsorship programmes, title partnerships, and on-ground brand activations across DIEMEX, IndiaMetExpo, Fitness Fest, and Maxx industrial media.',
  openGraph: {
    title: 'Sponsorship & Brand Partnerships | Maxx Business Media',
    description:
      'Strategic sponsorship programmes and brand activations across DIEMEX, IndiaMetExpo, Fitness Fest, and Maxx industrial media.',
    url: '/our-work/sponsorship-activation',
    images: [{ url: '/images/headder/sponsorship.jpg', alt: 'Maxx Business Media Sponsorship and Brand Partnerships' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sponsorship & Brand Partnerships | Maxx Business Media',
    description:
      'Sponsorship packages and brand activations across DIEMEX, IndiaMetExpo, and Fitness Fest.',
    images: ['/images/headder/sponsorship.jpg'],
  },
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
