import type { Metadata } from 'next';
import {
  PharmaceuticalCaseStudiesSection,
  PharmaceuticalFaqSection,
  PharmaceuticalHeroSection,
  PharmaceuticalServicesSection,
} from '@/components/our-work/pharmaceutical';

export const metadata: Metadata = {
  title: 'Pharma Conference Organiser',
  description:
    'Pharma Conference Organiser delivering medical and pharmaceutical conferences, seminars and events for global life sciences organisations.',
};

export default function OurWorkPharmaceuticalPage() {
  return (
    <main>
      <PharmaceuticalHeroSection />
      <PharmaceuticalServicesSection />
      <PharmaceuticalCaseStudiesSection />
      <PharmaceuticalFaqSection />
    </main>
  );
}
