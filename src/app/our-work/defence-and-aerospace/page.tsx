import type { Metadata } from 'next';
import {
  DefenceCaseStudiesSection,
  DefenceFaqSection,
  DefenceGallerySection,
  DefenceHeroSection,
  DefenceServicesSection,
} from '@/components/our-work/defence-and-aerospace';

export const metadata: Metadata = {
  title: 'UK Based Aerospace & Defence Events Agency - Maxx Business Media ',
  description:
    'Award-winning aerospace and defence events agency delivering conferences, exhibitions, air show activations, hospitality programmes and stakeholder engagement worldwide.',
};

export default function OurWorkDefenceAndAerospacePage() {
  return (
    <main>
      <DefenceHeroSection />
      <DefenceServicesSection />
      <DefenceCaseStudiesSection />
      <DefenceGallerySection />
      <DefenceFaqSection />
    </main>
  );
}
