import portfolioJson from '@/data/portfolio.json';
import newsJson from '@/data/news.json';
import { OUR_WORK_CARDS } from '@/data/our-work';
import type { NewsEntry, PortfolioEntry } from '@/lib/block-types';

export type { NewsEntry, PortfolioEntry };

const OUR_WORK_CARD_MAP = new Map(OUR_WORK_CARDS.map((card) => [card.slug, card]));

export const PORTFOLIO: PortfolioEntry[] = (portfolioJson as PortfolioEntry[]).map((entry) => {
  const override = OUR_WORK_CARD_MAP.get(entry.slug);
  if (!override) {
    return {
      ...entry,
      categories: [],
    };
  }
  return {
    ...entry,
    title: override.title,
    description: override.description,
    cardImage: override.cardImage,
    cardAlt: override.cardAlt,
    href: override.href,
    eventDate: override.eventDate,
    location: override.location,
    categories: override.categories,
  };
});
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
