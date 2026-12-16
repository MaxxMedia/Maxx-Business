import type { Metadata } from 'next';
import {
  DefenceCaseStudiesSection,
  DefenceFaqSection,
  DefenceGallerySection,
  DefenceHeroSection,
  DefenceServicesSection,
} from '@/components/our-work/defence-and-aerospace';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Aerospace & Defence Precision Manufacturing Exhibitions | Maxx Business Media',
  description:
    'Precision aerospace and defence manufacturing, high-tolerance tooling, 3D metrology, and executive B2B forums across DIEMEX and IndiaMetExpo.',
  path: '/our-work/defence-and-aerospace',
  image: '/images/headder/Conference.jpg',
  imageAlt: 'Aerospace and Defence Precision Manufacturing',
});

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
