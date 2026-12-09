import type { Metadata } from 'next';
import { NEWS } from '@/lib/site-data';
import HeroBanner from '@/components/blocks/HeroBanner';
import BlogListingBlock from '@/components/blocks/BlogListingBlock';

export const metadata: Metadata = {
  title: 'News - Rapiergroup',
  description: 'Latest news, insights and updates from Rapiergroup – a global creative agency delivering award‑winning events, exhibitions and live experiences.',
};

export default function NewsPage() {
  return (
    <main>
      <HeroBanner
        id="block-696e663bd1ea1"
        aspectRatioClass="xl:aspect-[200/49] 2xl:aspect-[40/9]"
        image={{
          src: '/wp-content/uploads/2026/03/Rapiergroup_Services.jpg',
          alt: 'Sibos closing event',
          width: '2072',
          height: '1000',
          srcSet: '/wp-content/uploads/2026/03/Rapiergroup_Services.jpg 2072w',
          sizes: '100vw',
        }}
        overlayOpacity={0.7}
        wideCol
        heading={{ level: 1, text: 'News & insights' }}
      />
      <BlogListingBlock
        featuredPost={NEWS[0]}
        initialPosts={NEWS.slice(1, 7)}
        showNewsletter
      />
    </main>
  );
}
