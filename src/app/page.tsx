import type { Metadata } from 'next';
import {
  HomeAwardsSection,
  HomeExhibitorsSection,
  HomeHeroSection,
  HomeIntroSection,
  HomeMissionStatementSection,
  HomeServicesSection,
  HomeTeamMediaSection,
  HomeWhyMaxxSection,
  HomeWorkSection,
} from '@/components/home';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Maxx Business Media | Creating Powerful Business Connections',
  description:
    'Maxx Business Media delivers B2B trade exhibitions, industry conferences, live events, and industrial publishing across DIEMEX, IndiaMetExpo, Fitness Fest, ToolingTrends.com, and MetrologyUpdate.com.',
  path: '/',
  twitterDescription:
    'B2B trade exhibitions, conferences, and industrial publishing across DIEMEX, IndiaMetExpo, Fitness Fest, ToolingTrends.com, and MetrologyUpdate.com.',
});

export default function HomePage() {
  return (
    <main>
      <HomeHeroSection />
      <HomeIntroSection />
      <HomeServicesSection />
      <HomeWorkSection />
      <HomeExhibitorsSection />
      <HomeMissionStatementSection />
      {/* <HomeAwardsSection /> */}
      <HomeTeamMediaSection />
      <HomeWhyMaxxSection />
    </main>
  );
}
