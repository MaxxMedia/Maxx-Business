import type { Metadata } from 'next';
import OurWorkOverview from '@/components/our-work/OurWorkOverview';

export const metadata: Metadata = {
  title: 'Our Work | Maxx Business Media  - See Our Work Around The World',
  description:
    'See examples of our work from around the world. From major exhibitions to corporate conferences, in various industries. Learn more about our work here.',
};

export default function OurWorkPage() {
  return <OurWorkOverview />;
}
