import type { Metadata } from 'next';
import {
  AutomotiveCaseStudiesSection,
  AutomotiveFaqSection,
  AutomotiveHeroSection,
  AutomotiveServicesSection,
} from '@/components/our-work/automotive';

export const metadata: Metadata = {
  title: 'UK Based Automotive Events Agency',
  description:
    'Maxx Business Media  are the UK’s leading Automotive Event Agency, helping car manufacturers increase their value in Conferences and Exhibitions in London and the UK',
};

export default function OurWorkAutomotivePage() {
  return (
    <main>
      <AutomotiveHeroSection />
      <AutomotiveServicesSection />
      <AutomotiveCaseStudiesSection />
      <AutomotiveFaqSection />
    </main>
  );
}
