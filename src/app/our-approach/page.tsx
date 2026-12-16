import type { Metadata } from 'next';
import {
  OurApproachHeroSection,
  OurApproachMediaSection,
  OurApproachProcessSection,
  OurApproachStandardsSection,
  OurApproachTestimonialsSection,
  OurApproachUniquenessSection,
  OurApproachValuesSection,
} from '@/components/our-approach';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Our Approach | Six-Stage Event & Media Delivery | Maxx Business Media',
  description:
    'Explore how Maxx Business Media delivers measurable exhibition, conference, and media results across DIEMEX, IndiaMetExpo, and Fitness Fest through a proven six-stage process.',
  path: '/our-approach',
  image: '/images/headder/Ourapproach.jpg',
  imageAlt: 'Our Approach at Maxx Business Media',
});

export default function OurApproachPage() {
  return (
    <main>
      <OurApproachHeroSection />
      <OurApproachUniquenessSection />
      <OurApproachProcessSection />
      <OurApproachValuesSection />
      <OurApproachMediaSection />
      <OurApproachStandardsSection />
      <OurApproachTestimonialsSection />
    </main>
  );
}
