import type { MetadataRoute } from 'next';
import { fetchNewsPosts } from '@/lib/api';
import { SITE_URL } from '@/lib/seo';
import { NEWS, PORTFOLIO, type NewsEntry } from '@/lib/site-data';

export const dynamic = 'force-dynamic';

const STATIC_PUBLIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/what-we-do', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/our-approach', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/our-approach/quality-standards', changeFrequency: 'yearly', priority: 0.6 },
  { path: '/our-awards', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/sustainability', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/sustainability/sustainability-policy', changeFrequency: 'yearly', priority: 0.6 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/team', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/work-with-us', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/careers', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/news', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/our-work', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/our-work/conferences', changeFrequency: 'monthly', priority: 0.8 },
  {
    path: '/our-work/professional-exhibition-organisers',
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  { path: '/our-work/events', changeFrequency: 'monthly', priority: 0.8 },
  {
    path: '/our-work/integrated-live-experiences',
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  { path: '/our-work/sponsorship-activation', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/our-work/automotive', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/our-work/defence-and-aerospace', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/our-work/financial-services', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/our-work/pharmaceutical', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/our-work/technology', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.4 },
  { path: '/cookie-policy', changeFrequency: 'yearly', priority: 0.4 },
  { path: '/terms-and-conditions', changeFrequency: 'yearly', priority: 0.4 },
  { path: '/corporate-social-responsibility', changeFrequency: 'yearly', priority: 0.4 },
  { path: '/modern-slavery-statement', changeFrequency: 'yearly', priority: 0.4 },
];

async function getAllNewsEntries(): Promise<NewsEntry[]> {
  const collected: NewsEntry[] = [];
  let page = 1;
  let hasNextPage = true;

  while (hasNextPage && page <= 50) {
    const res = await fetchNewsPosts({ page, pageSize: 100 });
    if (res.backendUnavailable || !res.data) {
      return page === 1 ? NEWS : collected;
    }
    collected.push(...res.data.items);
    hasNextPage = res.data.hasNextPage;
    page += 1;
  }

  return collected;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_PUBLIC_ROUTES.map((route) => ({
    url: route.path === '/' ? SITE_URL : `${SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const portfolioEntries: MetadataRoute.Sitemap = PORTFOLIO.map((item) => ({
    url: `${SITE_URL}/portfolio/${item.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const newsPosts = await getAllNewsEntries();
  const seenNewsSlugs = new Set<string>();
  const newsEntries: MetadataRoute.Sitemap = [];

  for (const post of newsPosts) {
    if (!post.slug || seenNewsSlugs.has(post.slug)) continue;
    seenNewsSlugs.add(post.slug);
    const parsedDate = post.dateIso ? new Date(post.dateIso) : null;
    newsEntries.push({
      url: `${SITE_URL}/news/${post.slug}`,
      ...(parsedDate && !Number.isNaN(parsedDate.getTime())
        ? { lastModified: parsedDate }
        : {}),
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  }

  return [...staticEntries, ...portfolioEntries, ...newsEntries];
}
