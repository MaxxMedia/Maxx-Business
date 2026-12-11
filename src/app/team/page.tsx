import type { Metadata } from 'next';
import HeroBanner from '@/components/blocks/HeroBanner';
import TeamPageView from '@/components/team/TeamPageView';
import { fetchTeamMembers } from '@/lib/api';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Our Team | Maxx Business Media',
  description:
    'Meet the leadership, event strategists, creative directors, and delivery specialists behind Maxx Business Media.',
};

export default async function TeamPage() {
  const teamRes = await fetchTeamMembers();

  return (
    <main>
      <HeroBanner
        id="team-hero"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2026/03/Rapiergroup-team.jpg',
          alt: 'Maxx Business Media team',
          width: '2048',
          height: '745',
          sizes: '100vw',
        }}
        overlayOpacity={0.65}
        wideCol
        heading={{ level: 1, text: 'Our Team' }}
        description="Meet the dedicated team behind our exhibitions, conferences and industrial media initiatives, bringing industries and businesses together."
      />
      <TeamPageView
        members={teamRes.data ?? []}
        backendUnavailable={teamRes.backendUnavailable}
      />
    </main>
  );
}
