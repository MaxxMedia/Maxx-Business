import portfolioJson from '@/data/portfolio.json';
import newsJson from '@/data/news.json';
import type { NewsEntry, PortfolioEntry } from '@/lib/block-types';

export type { NewsEntry, PortfolioEntry };

export const PORTFOLIO = portfolioJson as PortfolioEntry[];
export const NEWS = newsJson as NewsEntry[];

export function getPortfolioBySlug(slug: string): PortfolioEntry | undefined {
  const decoded = decodeURIComponent(slug);
  const lower = decoded.toLowerCase();
  return PORTFOLIO.find(
    (item) =>
      item.slug === slug ||
      item.slug === decoded ||
      item.slug.toLowerCase() === lower,
  );
}

export function getNewsBySlug(slug: string): NewsEntry | undefined {
  const decoded = decodeURIComponent(slug);
  return NEWS.find((item) => item.slug === slug || item.slug === decoded);
}
