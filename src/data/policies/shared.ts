import type { PolicySection } from '@/components/templates/PolicyPageTemplate';
import type { HeroBannerProps, InlineNode, RichNode } from '@/lib/block-types';

export function eventHeroBanner(text: string, level: 1 | 2 | 3 = 1): HeroBannerProps {
  return {
    id: 'block-698a1a2c8ff72',
    aspectRatioClass: 'xl:aspect-[200/49] 2xl:aspect-[40/9]',
    image: {
      src: '/images/headder/Events.jpg',
      alt: 'Maxx Business Media events and conferences',
      width: '1728',
      height: '901',
      srcSet: '/images/headder/Events.jpg 1728w',
      sizes: '100vw',
    },
    overlayOpacity: 0.7,
    wideCol: true,
    heading: { level, text },
  };
}

export function exhibitionHeroBanner(text: string, level: 1 | 2 | 3 = 2): HeroBannerProps {
  return {
    id: 'block-6980c9b88db63',
    aspectRatioClass: 'xl:aspect-[200/49] 2xl:aspect-[40/9]',
    image: {
      src: '/images/headder/ourwork.jpg',
      alt: 'Maxx Business Media exhibitions and industry forums',
      width: '1728',
      height: '901',
      srcSet: '/images/headder/ourwork.jpg 1728w',
      sizes: '100vw',
    },
    overlayOpacity: 0.7,
    wideCol: true,
    heading: { level, text },
  };
}

export function p(...children: InlineNode[]): RichNode {
  return { type: 'p', children };
}

export function heading(level: 1 | 2 | 3 | 4 | 5 | 6, ...children: InlineNode[]): RichNode {
  return { type: 'heading', level, children };
}

export function spanColor(color: string, ...children: InlineNode[]): InlineNode {
  return { type: 'span', color, children };
}

export function strong(...children: InlineNode[]): InlineNode {
  return { type: 'strong', children };
}

export function bold(...children: InlineNode[]): InlineNode {
  return { type: 'b', children };
}

export function link(
  href: string,
  children: InlineNode[],
  options?: { target?: string; rel?: string }
): InlineNode {
  return { type: 'a', href, ...options, children };
}

export function br(): InlineNode {
  return { type: 'br' };
}

export function list(items: InlineNode[][], ordered = false): RichNode {
  return {
    type: 'list',
    ordered,
    items: items.map((children) => [p(...children)]),
  };
}

export function policySection(
  id: string,
  content: RichNode[],
  backgroundColor = '#1e1a27'
): PolicySection {
  return {
    kind: 'single-column',
    id,
    backgroundColor,
    content,
  };
}
