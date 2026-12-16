import type { Metadata } from 'next';
import {
  AutomotiveCaseStudiesSection,
  AutomotiveFaqSection,
  AutomotiveHeroSection,
  AutomotiveServicesSection,
} from '@/components/our-work/automotive';

export const metadata: Metadata = {
  title: 'Automotive Tooling, EV & Manufacturing Exhibitions | Maxx Business Media',
  description:
    'Automotive die-casting, stamping, press tools, EV component manufacturing, and industry showcases across DIEMEX, IndiaMetExpo, and Fitness Fest by Maxx Business Media.',
  openGraph: {
    title: 'Automotive Tooling, EV & Manufacturing Exhibitions | Maxx Business Media',
    description:
      'Automotive die-casting, stamping, press tools, EV component manufacturing, and industry showcases across DIEMEX and IndiaMetExpo.',
    url: '/our-work/automotive',
    images: [{ url: '/images/headder/Exhibition.jpg', alt: 'Automotive Tooling and Manufacturing at DIEMEX' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Automotive Tooling, EV & Manufacturing Exhibitions | Maxx Business Media',
    description:
      'Automotive tooling, die-casting, and EV manufacturing showcases across DIEMEX and IndiaMetExpo.',
    images: ['/images/headder/Exhibition.jpg'],
  },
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
