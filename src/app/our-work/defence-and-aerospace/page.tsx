import type { Metadata } from 'next';
import {
  DefenceCaseStudiesSection,
  DefenceFaqSection,
  DefenceGallerySection,
  DefenceHeroSection,
  DefenceServicesSection,
} from '@/components/our-work/defence-and-aerospace';

export const metadata: Metadata = {
  title: 'Aerospace & Defence Precision Manufacturing Exhibitions | Maxx Business Media',
  description:
    'Precision aerospace and defence manufacturing, high-tolerance tooling, 3D metrology, and executive B2B forums across DIEMEX and IndiaMetExpo.',
  openGraph: {
    title: 'Aerospace & Defence Precision Manufacturing Exhibitions | Maxx Business Media',
    description:
      'Precision aerospace and defence manufacturing, high-tolerance tooling, and metrology showcases across DIEMEX and IndiaMetExpo.',
    url: '/our-work/defence-and-aerospace',
    images: [{ url: '/images/headder/Conference.jpg', alt: 'Aerospace and Defence Precision Manufacturing' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aerospace & Defence Precision Manufacturing Exhibitions | Maxx Business Media',
    description:
      'High-tolerance tooling, precision metrology, and B2B manufacturing forums at DIEMEX and IndiaMetExpo.',
    images: ['/images/headder/Conference.jpg'],
  },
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
