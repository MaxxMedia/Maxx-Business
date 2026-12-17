import type { ReactNode } from 'react';

export interface InlineStyle {
  color?: string;
  backgroundColor?: string;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  fontSize?: string;
  fontWeight?: string | number;
  textDecoration?: string;
  marginBottom?: string;
  paddingTop?: string;
  paddingBottom?: string;
}

export type InlineNode =
  | string
  | { type: 'br' }
  | {
      type: 'strong' | 'b' | 'em' | 'i' | 'u' | 'small' | 'sub' | 'sup' | 'cite' | 'span' | 'time';
      className?: string;
      color?: string;
      dateTime?: string;
      children: InlineNode[];
    }
  | {
      type: 'a';
      href: string;
      target?: string;
      rel?: string;
      className?: string;
      children: InlineNode[];
    }
  | {
      type: 'img';
      src: string;
      alt: string;
      width?: string;
      height?: string;
      srcSet?: string;
      sizes?: string;
      className?: string;
    };

export type RichNode =
  | {
      type: 'p';
      className?: string;
      align?: 'left' | 'center' | 'right';
      children: InlineNode[];
    }
  | {
      type: 'heading';
      level: 1 | 2 | 3 | 4 | 5 | 6;
      className?: string;
      align?: 'left' | 'center' | 'right';
      children: InlineNode[];
    }
  | {
      type: 'list';
      ordered?: boolean;
      className?: string;
      items: RichNode[][];
    }
  | {
      type: 'blockquote';
      className?: string;
      children: RichNode[];
    }
  | {
      type: 'figure';
      className?: string;
      src?: string;
      alt?: string;
      width?: string;
      height?: string;
      caption?: InlineNode[];
      children?: RichNode[];
    }
  | {
      type: 'img';
      src: string;
      alt: string;
      width?: string;
      height?: string;
      srcSet?: string;
      sizes?: string;
      className?: string;
    }
  | {
      type: 'iframe';
      src: string;
      title?: string;
      allow?: string;
      className?: string;
    }
  | {
      type: 'buttonLink';
      href: string;
      label: string;
      variant?:
        | 'outline-light'
        | 'light'
        | 'maxx-purple'
        | 'outline-purple'
        | 'outline-gold'
        | 'dark-outline-light'
        | 'gradient';
      target?: string;
      rel?: string;
      className?: string;
    }
  | { type: 'divider'; className?: string }
  | { type: 'hr'; className?: string }
  | {
      type: 'table';
      className?: string;
      headers: {
        cells: { text: RichNode[]; colSpan?: number; isTitleCell?: boolean }[];
      }[];
      rows: {
        cells: { text: RichNode[]; colSpan?: number }[];
      }[];
    }
  | {
      type: 'gallery';
      images: { src: string; alt: string; width?: string; height?: string }[];
    }
  | {
      type: 'group';
      className?: string;
      children: RichNode[];
    };

export type RichSlot = RichNode[] | ReactNode;

export interface ButtonLinkItem {
  href: string;
  label: string;
  variant?:
    | 'outline-light'
    | 'light'
    | 'maxx-purple'
    | 'outline-purple'
    | 'outline-gold'
    | 'dark-outline-light'
    | 'gradient';
  target?: string;
  rel?: string;
  className?: string;
}

export interface HeroBannerProps {
  id?: string;
  fullHeight?: boolean;
  borderBottomWhite?: boolean;
  aspectRatioClass?: string;
  alignFull?: boolean;
  backgroundColor?: string;
  videoSrc?: string;
  image?: {
    src: string;
    alt: string;
    width?: string;
    height?: string;
    srcSet?: string;
    sizes?: string;
    objectPosition?: string;
  };
  overlayOpacity?: number;
  wideCol?: boolean;
  heading?: { level: 1 | 2 | 3; text: string; className?: string; color?: string };
  subheading?: { level: 2 | 3; text: string; className?: string; color?: string };
  description?: string;
  cta?: { label: string; href: string; target?: string; variant?: string };
}

export interface BannerStatsProps {
  id?: string;
  badge: string;
  title: string;
  subtitle?: string;
  description?: string;
  backgroundImage?: { src: string; alt: string };
  overlayOpacity?: number;
  stats: { number: string; label: string }[];
}

export interface StatItem {
  number: string;
  label: string;
}

export interface SingleColumnBlockProps {
  id?: string;
  backgroundColor?: string;
  bgSecondary?: boolean;
  noPadding?: boolean;
  pb24?: boolean;
  whiteBorder?: boolean;
  alignFull?: boolean;
  maxWidth620?: boolean;
  colWidth?: 'full' | '8' | '10';
  justifyCenter?: boolean;
  textCenter?: boolean;
  showDivider?: boolean;
  backgroundImage?: { src: string; alt: string };
  overlayOpacity?: number;
  content?: RichSlot;
  children?: ReactNode;
}

export interface TwoColumnsBlockProps {
  id?: string;
  backgroundColor?: string;
  whiteBorder?: boolean;
  pt5?: boolean;
  pb3?: boolean;
  alignFull?: boolean;
  showDivider?: boolean;
  leftContent?: RichSlot;
  rightContent?: RichSlot;
  leftNoMarginBottom?: boolean;
  rightNoMarginBottom?: boolean;
  leftChildren?: ReactNode;
  rightChildren?: ReactNode;
}

export interface CommitmentBlockProps {
  id?: string;
  backgroundColor?: string;
  iconWide?: boolean;
  subheading: string;
  heading: string;
  body: RichSlot;
  cardTitle: string;
  cardGlowing?: boolean;
  commitments: {
    iconSrc: string;
    iconAlt: string;
    content: RichSlot;
  }[];
}

export interface FullwidthSplitBlockProps {
  id?: string;
  backgroundColor?: string;
  image: {
    src: string;
    alt: string;
    srcSet?: string;
    sizes?: string;
    parallaxSpeed?: string;
  };
  heading?: RichSlot;
  body: RichSlot;
}

export interface ThreeColumnsBlockProps {
  id?: string;
  backgroundColor?: string;
  showDivider?: boolean;
  backgroundImage?: { src: string; alt: string };
  overlayOpacity?: number;
  columns: RichSlot[];
}

export interface TwoColumnContentMediaProps {
  id?: string;
  backgroundColor?: string;
  contentBackgroundColor?: string;
  containedSplit?: boolean;
  mediaLeft?: boolean;
  media: {
    type: 'image' | 'video-embed';
    src: string;
    alt?: string;
    srcSet?: string;
    sizes?: string;
    parallaxSpeed?: string;
    embedUrl?: string;
  };
  content?: RichSlot;
  children?: ReactNode;
}

export interface ServiceGridItem {
  content: RichSlot;
}

export interface ServiceGridBlockProps {
  id?: string;
  backgroundColor?: string;
  heading?: string;
  headingColor?: string;
  intro?: RichSlot;
  itemBg?: string;
  sectionPaddingTop?: string;
  sectionPaddingBottom?: string;
  containerPaddingTopLg?: string;
  items: ServiceGridItem[];
}

export interface FullWidthMediaBlockProps {
  id?: string;
  backgroundColor?: string;
  minHeight?: boolean;
  whiteBorders?: boolean;
  innerBorder?: boolean;
  caption?: string;
  mediaType: 'image' | 'video' | 'embed';
  src?: string;
  alt?: string;
  width?: string;
  height?: string;
  srcSet?: string;
  sizes?: string;
  parallaxSpeed?: string;
  poster?: string;
  embedUrl?: string;
  embedUrlAutoplay?: string;
}

export interface AwardSlide {
  level: string;
  colorClass: string;
  iconUrl: string;
  title: string;
  subtitle?: string;
}

export interface LogoSlide {
  src: string;
  alt: string;
}

export interface ProcessStepItem {
  number: string;
  title: string;
  iconSrc: string;
  iconAlt: string;
  bullets: string[];
}

export interface TestimonialItem {
  photoSrc: string;
  photoAlt: string;
  quote: string;
  clientName: string;
  clientTitle?: string;
  clientCompany?: string;
}

export interface ProjectCardItem {
  slug: string;
  title: string;
  image: string;
  alt: string;
}

export interface IconTextItem {
  iconSrc: string;
  iconAlt: string;
  title: string;
  description: string;
}

export interface MasonryItem {
  side: 'left' | 'right';
  breakout?: boolean;
  noCaption?: boolean;
  offsetTop?: string;
  type: 'image' | 'embed';
  src: string;
  alt?: string;
  width?: string;
  height?: string;
  parallaxSpeed?: string;
  caption?: RichSlot;
}

export interface MasonryImageGridProps {
  id?: string;
  backgroundColor?: string;
  heading?: string;
  introTitle?: string;
  introTagline?: string;
  introBody?: RichSlot;
  items: MasonryItem[];
}

export type PortfolioSection =
  | ({ kind: 'hero-banner' } & HeroBannerProps)
  | ({ kind: 'banner-stats' } & BannerStatsProps)
  | ({ kind: 'single-column' } & SingleColumnBlockProps)
  | ({ kind: 'two-columns' } & TwoColumnsBlockProps)
  | ({ kind: 'three-columns' } & ThreeColumnsBlockProps)
  | ({ kind: 'two-column-content-media' } & TwoColumnContentMediaProps)
  | ({ kind: 'service-grid' } & ServiceGridBlockProps)
  | ({ kind: 'full-width-media' } & FullWidthMediaBlockProps)
  | ({ kind: 'icon-text-grid' } & { id?: string; backgroundColor?: string; items: IconTextItem[] })
  | ({ kind: 'masonry-image-grid' } & MasonryImageGridProps)
  | {
      kind: 'case-study-meta';
      id?: string;
      items: { label: string; links: { href: string; text: string }[] }[];
    }
  | {
      kind: 'project-grid';
      id?: string;
      backgroundColor?: string;
      isRelated?: boolean;
      heading?: string;
      introTitle?: string;
      introDescription?: string;
      terms?: string[];
      hasLoadMore?: boolean;
      cards: ProjectCardItem[];
    };

export interface PortfolioEntry {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  cardImage: string;
  cardAlt: string;
  href?: string;
  eventDate?: string;
  location?: string;
  categories: string[];
  sectors: string[];
  order: number;
  sections: PortfolioSection[];
}

export interface NewsEntry {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  badge: string;
  dateIso: string;
  dateFormatted: string;
  image: string;
  excerpt: string;
  body: RichNode[];
  prevPost?: { slug: string; title?: string };
  nextPost?: { slug: string; title?: string };
  relatedPosts: {
    slug: string;
    title: string;
    badge: string;
    dateFormatted: string;
    image: string;
  }[];
}
