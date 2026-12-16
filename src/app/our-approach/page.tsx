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

export const metadata: Metadata = {
  title: 'Our Approach | Maxx Business Media - What Makes Us Unique?',
  description:
    'Explore how Maxx Business Media delivers measurable exhibition, conference, and media results across DIEMEX, IndiaMetExpo, and Fitness Fest through a proven six-stage process.',
  openGraph: {
    title: 'Our Approach | Maxx Business Media - What Makes Us Unique?',
    description:
      'Explore how Maxx Business Media delivers measurable exhibition, conference, and media results through our six-stage process and core delivery values.',
    url: '/our-approach',
  },
  twitter: {
    title: 'Our Approach | Maxx Business Media',
    description:
      'Discover how Maxx Business Media delivers measurable results across exhibitions, conferences, and B2B media.',
  },
};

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
