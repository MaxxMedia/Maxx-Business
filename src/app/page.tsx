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

export const metadata: Metadata = {
  title: 'Maxx Business Media  | Creating Powerful Business Connections',
  description:
    'Maxx Business Media  creates powerful human experiences by connecting people and brands. We deliver events, exhibitions, virtual events and more.',
};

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
