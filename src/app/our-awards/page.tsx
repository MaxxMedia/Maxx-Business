import type { Metadata } from 'next';
import { OurAwardsHeroSection, OurAwardsTimelineSection } from '@/components/our-awards';

export const metadata: Metadata = {
  title: 'Milestones & Recognition | Maxx Business Media',
  description:
    'Explore Maxx Business Media’s exhibition, conference, and industrial media milestones across DIEMEX, IndiaMetExpo, Fitness Fest, ToolingTrends.com, and MetrologyUpdate.com.',
  openGraph: {
    title: 'Milestones & Recognition | Maxx Business Media',
    description:
      'Explore Maxx Business Media’s exhibition, conference, and industrial media milestones across DIEMEX, IndiaMetExpo, Fitness Fest, ToolingTrends.com, and MetrologyUpdate.com.',
    url: '/our-awards',
  },
  twitter: {
    title: 'Milestones & Recognition | Maxx Business Media',
    description:
      'Milestones and industry recognition across DIEMEX, IndiaMetExpo, Fitness Fest, and Maxx industrial media platforms.',
  },
};

export default function OurAwardsPage() {
  return (
    <main>
      <OurAwardsHeroSection />
      <OurAwardsTimelineSection />
    </main>
  );
}
