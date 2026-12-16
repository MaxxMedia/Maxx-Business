import type { Metadata } from 'next';
import {
  PharmaceuticalCaseStudiesSection,
  PharmaceuticalFaqSection,
  PharmaceuticalHeroSection,
  PharmaceuticalServicesSection,
} from '@/components/our-work/pharmaceutical';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Medical & Pharma Tooling & Metrology Exhibitions | Maxx Business Media',
  description:
    'Medical device manufacturing, pharmaceutical packaging moulds, cleanroom injection tooling, and optical inspection showcases at DIEMEX and IndiaMetExpo.',
  path: '/our-work/pharmaceutical',
  image: '/images/headder/Industral.jpg',
  imageAlt: 'Medical and Pharma Tooling Exhibitions',
});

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
