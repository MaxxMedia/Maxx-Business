import type { Metadata } from 'next';
import OurWorkOverview from '@/components/our-work/OurWorkOverview';

export const metadata: Metadata = {
  title: 'Our Work | Maxx Business Media',
  description:
    'Explore exhibitions, conferences, live events, sponsorships, and industrial media delivered by Maxx Business Media across DIEMEX, IndiaMetExpo, Fitness Fest, ToolingTrends.com, and MetrologyUpdate.com.',
  openGraph: {
    title: 'Our Work | Maxx Business Media',
    description:
      'Explore exhibitions, conferences, live events, sponsorships, and industrial media delivered by Maxx Business Media across DIEMEX, IndiaMetExpo, and Fitness Fest.',
    url: '/our-work',
    images: [{ url: '/images/headder/ourwork.jpg', alt: 'Maxx Business Media Our Work' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Work | Maxx Business Media',
    description:
      'Explore B2B exhibitions, conferences, live events, and industrial media by Maxx Business Media.',
    images: ['/images/headder/ourwork.jpg'],
  },
};

export default function OurWorkPage() {
  return <OurWorkOverview />;
}
