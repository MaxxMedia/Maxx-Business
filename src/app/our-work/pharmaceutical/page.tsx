import type { Metadata } from 'next';
import {
  PharmaceuticalCaseStudiesSection,
  PharmaceuticalFaqSection,
  PharmaceuticalHeroSection,
  PharmaceuticalServicesSection,
} from '@/components/our-work/pharmaceutical';

export const metadata: Metadata = {
  title: 'Medical & Pharma Tooling & Metrology Exhibitions | Maxx Business Media',
  description:
    'Medical device manufacturing, pharmaceutical packaging moulds, cleanroom injection tooling, and optical inspection showcases at DIEMEX and IndiaMetExpo.',
  openGraph: {
    title: 'Medical & Pharma Tooling & Metrology Exhibitions | Maxx Business Media',
    description:
      'Medical device tooling, pharma packaging moulds, and precision optical inspection at DIEMEX and IndiaMetExpo.',
    url: '/our-work/pharmaceutical',
    images: [{ url: '/images/headder/Industral.jpg', alt: 'Medical and Pharma Tooling Exhibitions' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medical & Pharma Tooling & Metrology Exhibitions | Maxx Business Media',
    description:
      'Medical device manufacturing, cleanroom moulds, and precision inspection showcases at DIEMEX and IndiaMetExpo.',
    images: ['/images/headder/Industral.jpg'],
  },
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
