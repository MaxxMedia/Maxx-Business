import type { Metadata } from 'next';
import {
  OurApproachAwardsSection,
  OurApproachHeroSection,
  OurApproachMediaSection,
  OurApproachProcessSection,
  OurApproachStandardsSection,
  OurApproachTestimonialsSection,
  OurApproachUniquenessSection,
  OurApproachValuesSection,
} from '@/components/our-approach';

export const metadata: Metadata = {
  title: 'Our Approach | Maxx Business Media  - What makes us unique?',
  description:
    'Explore how Maxx Business Media  delivers measurable results through honest, agile strategy and proven event delivery processes.',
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
      {/* <OurApproachAwardsSection /> */}
      <OurApproachTestimonialsSection />
    </main>
  );
}
