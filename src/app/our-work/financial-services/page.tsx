import type { Metadata } from 'next';
import {
  FinancialServicesCaseStudiesSection,
  FinancialServicesFaqSection,
  FinancialServicesHeroSection,
  FinancialServicesOverviewSection,
} from '@/components/our-work/financial-services';

export const metadata: Metadata = {
  title: 'Industrial Business Forums & Executive Summits | Maxx Business Media',
  description:
    'B2B industrial business forums, OEM leadership summits, investor roundtables, and trade partnerships across DIEMEX, IndiaMetExpo, and Maxx Business Media.',
  openGraph: {
    title: 'Industrial Business Forums & Executive Summits | Maxx Business Media',
    description:
      'B2B industrial business forums, OEM leadership summits, and trade partnerships across DIEMEX and IndiaMetExpo.',
    url: '/our-work/financial-services',
    images: [{ url: '/images/headder/ourwork.jpg', alt: 'Industrial Business Forums and Executive Summits' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industrial Business Forums & Executive Summits | Maxx Business Media',
    description:
      'Executive manufacturing summits, OEM buyer meets, and industrial media forums by Maxx Business Media.',
    images: ['/images/headder/ourwork.jpg'],
  },
};

export default function OurWorkFinancialServicesPage() {
  return (
    <main>
      <FinancialServicesHeroSection />
      <FinancialServicesOverviewSection />
      <FinancialServicesCaseStudiesSection />
      <FinancialServicesFaqSection />
    </main>
  );
}
