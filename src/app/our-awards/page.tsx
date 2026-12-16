import type { Metadata } from 'next';
import { OurAwardsHeroSection, OurAwardsTimelineSection } from '@/components/our-awards';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Milestones & Recognition | Maxx Business Media',
  description:
    'Explore Maxx Business Media’s exhibition, conference, and industrial media milestones across DIEMEX, IndiaMetExpo, Fitness Fest, ToolingTrends.com, and MetrologyUpdate.com.',
  path: '/our-awards',
  image: '/images/headder/Ourapproach.jpg',
  imageAlt: 'Milestones and Recognition at Maxx Business Media',
});

export default function OurAwardsPage() {
  return (
    <main>
      <OurAwardsHeroSection />
      <OurAwardsTimelineSection />
    </main>
  );
}
