import Link from 'next/link';
import React from 'react';
import type { ButtonLinkItem, InlineNode, RichNode, RichSlot } from '@/lib/block-types';

export const BUTTON_VARIANT_MAP: Record<string, string> = {
  'outline-light': 'border border-white text-white hover:bg-white hover:text-black',
  light: 'border border-white bg-white text-black hover:bg-[#d9d9d9]',
  'rapier-purple':
    'border border-rapier-purple bg-rapier-purple text-white hover:bg-[#9158bb] hover:border-[#9158bb]',
  'outline-purple':
    'border border-rapier-purple bg-transparent text-white hover:bg-rapier-purple',
  'outline-gold':
    'border border-rapier-warm-yellow bg-transparent text-white hover:bg-rapier-warm-yellow hover:border-transparent',
  'dark-outline-light':
    'border-y border-x-2 border-y-white/50 border-x-white/90 bg-transparent text-white hover:border-y-white/70 hover:border-x-white',
  gradient:
    'border border-white/20 text-white bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] hover:bg-[linear-gradient(162deg,#ac3c73,#262154)] hover:border-white/30',
};

function renderInline(node: InlineNode, key: string | number): React.ReactNode {
  if (typeof node === 'string') return node;
  if (node.type === 'br') return <br key={key} />;

  if (node.type === 'img') {
    return (
      <img
        key={key}
        src={node.src}
        alt={node.alt}
        width={node.width}
        height={node.height}
        srcSet={node.srcSet}
        sizes={node.sizes}
        loading="lazy"
        decoding="async"
        className={node.className || 'h-auto max-w-full'}
      />
    );
  }

  const children = node.children.map((c, i) => renderInline(c, `${key}-${i}`));

  if (node.type === 'a') {
    const isInternal =
      node.href.startsWith('/') && !node.href.endsWith('.pdf') && node.target !== '_blank';
    if (isInternal) {
      return (
        <Link key={key} href={node.href} className={node.className}>
          {children}
        </Link>
      );
    }
    return (
      <a
        key={key}
        href={node.href}
        target={node.target}
        rel={node.rel || (node.target === '_blank' ? 'noopener noreferrer' : undefined)}
        className={node.className}
      >
        {children}
      </a>
    );
  }

  const Tag = node.type;
  return (
    <Tag
      key={key}
      className={node.className}
      style={node.color ? { color: node.color } : undefined}
      {...(node.type === 'time' && node.dateTime ? { dateTime: node.dateTime } : {})}
    >
      {children}
    </Tag>
  );
}

function alignClass(align?: 'left' | 'center' | 'right') {
  if (align === 'center') return 'text-center';
  if (align === 'right') return 'text-right';
  if (align === 'left') return 'text-left';
  return '';
}

function renderRichNode(node: RichNode, key: string | number): React.ReactNode {
  switch (node.type) {
    case 'p':
      return (
        <p key={key} className={`${alignClass(node.align)} ${node.className || ''}`.trim() || undefined}>
          {node.children.map((c, i) => renderInline(c, `${key}-${i}`))}
        </p>
      );

    case 'heading': {
      const Tag = `h${node.level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
      return (
        <Tag key={key} className={`${alignClass(node.align)} ${node.className || ''}`.trim() || undefined}>
          {node.children.map((c, i) => renderInline(c, `${key}-${i}`))}
        </Tag>
      );
    }

    case 'list': {
      const ListTag = node.ordered ? 'ol' : 'ul';
      return (
        <ListTag key={key} className={node.className}>
          {node.items.map((itemNodes, idx) => (
            <li key={idx}>{itemNodes.map((n, j) => renderRichNode(n, `${key}-li-${idx}-${j}`))}</li>
          ))}
        </ListTag>
      );
    }

    case 'blockquote':
      return (
        <blockquote key={key} className={node.className}>
          {node.children.map((c, i) => renderRichNode(c, `${key}-${i}`))}
        </blockquote>
      );

    case 'figure':
      return (
        <figure key={key} className={`mb-6 ${node.className || ''}`.trim()}>
          {node.src && (
            <img
              src={node.src}
              alt={node.alt || ''}
              width={node.width}
              height={node.height}
              loading="lazy"
              decoding="async"
              className="h-auto max-w-full rounded-xl"
            />
          )}
          {node.children?.map((c, i) => renderRichNode(c, `${key}-fig-${i}`))}
          {node.caption && (
            <figcaption className="mt-2.5 text-[0.9rem] text-white/60">
              {node.caption.map((c, i) => renderInline(c, `${key}-cap-${i}`))}
            </figcaption>
          )}
        </figure>
      );

    case 'img':
      return (
        <img
          key={key}
          src={node.src}
          alt={node.alt}
          width={node.width}
          height={node.height}
          srcSet={node.srcSet}
          sizes={node.sizes}
          loading="lazy"
          decoding="async"
          className={node.className || 'h-auto max-w-full'}
        />
      );

    case 'iframe':
      return (
        <div key={key} className="mb-6 aspect-video w-full overflow-hidden rounded-xl">
          <iframe
            src={node.src}
            title={node.title || 'Embedded media'}
            allow={node.allow || 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'}
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      );

    case 'buttonLink': {
      const variantCls =
        BUTTON_VARIANT_MAP[node.variant || 'outline-light'] || BUTTON_VARIANT_MAP['outline-light'];
      const baseCls = `inline-block cursor-pointer rounded-full px-6 py-[0.375rem] lg:px-8 text-center text-[1.1875rem] leading-[1.5] no-underline transition-all duration-150 ${variantCls} ${
        node.className || ''
      }`.trim();

      const isInternal =
        node.href.startsWith('/') && !node.href.endsWith('.pdf') && node.target !== '_blank';
      if (isInternal) {
        return (
          <Link key={key} href={node.href} className={baseCls}>
            {node.label}
          </Link>
        );
      }
      return (
        <a
          key={key}
          href={node.href}
          target={node.target}
          rel={node.rel || (node.target === '_blank' ? 'noopener noreferrer' : undefined)}
          className={baseCls}
        >
          {node.label}
        </a>
      );
    }

    case 'divider':
      return (
        <div
          key={key}
          className={`mb-8 h-1 w-20 rounded-[2px] bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] ${
            node.className || ''
          }`.trim()}
        />
      );

    case 'hr':
      return (
        <hr
          key={key}
          className={`mt-[10px] mb-0 border-0 border-b border-rapier-tertiary opacity-100 ${
            node.className || ''
          }`.trim()}
        />
      );

    case 'table':
      return (
        <div key={key} className="mb-6 w-full overflow-x-auto">
          <table className="w-full border-collapse border border-white/20 bg-rapier-secondary text-white">
            {node.headers.length > 0 && (
              <thead>
                {node.headers.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.cells.map((cell, cIdx) => (
                      <th
                        key={cIdx}
                        colSpan={cell.colSpan}
                        className={`border border-white/20 bg-transparent px-4 py-3 text-left text-white ${
                          cell.isTitleCell ? 'pb-3 font-bold' : 'font-semibold'
                        }`}
                      >
                        {cell.text.map((n, j) => renderRichNode(n, `${key}-th-${rIdx}-${cIdx}-${j}`))}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
            )}
            <tbody>
              {node.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.cells.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      colSpan={cell.colSpan}
                      className="border border-white/20 bg-transparent px-4 py-3 text-white"
                    >
                      {cell.text.map((n, j) => renderRichNode(n, `${key}-td-${rIdx}-${cIdx}-${j}`))}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'gallery':
      return (
        <div key={key} className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {node.images.map((img, idx) => (
            <img
              key={idx}
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-xl object-cover"
            />
          ))}
        </div>
      );

    case 'group':
      return (
        <div key={key} className={node.className}>
          {node.children.map((c, i) => renderRichNode(c, `${key}-g-${i}`))}
        </div>
      );
  }
}

export function renderButtonLink(node: ButtonLinkItem, key: string | number = 'btn'): React.ReactNode {
  const variantCls =
    BUTTON_VARIANT_MAP[node.variant || 'outline-light'] || BUTTON_VARIANT_MAP['outline-light'];
  const baseCls = `inline-block cursor-pointer rounded-full px-6 py-[0.375rem] lg:px-8 text-center text-[1.1875rem] leading-[1.5] no-underline transition-all duration-150 ${variantCls} ${
    node.className || ''
  }`.trim();

  const isInternal =
    node.href.startsWith('/') && !node.href.endsWith('.pdf') && node.target !== '_blank';
  if (isInternal) {
    return (
      <Link key={key} href={node.href} className={baseCls}>
        {node.label}
      </Link>
    );
  }
  return (
    <a
      key={key}
      href={node.href}
      target={node.target}
      rel={node.rel || (node.target === '_blank' ? 'noopener noreferrer' : undefined)}
      className={baseCls}
    >
      {node.label}
    </a>
  );
}

function isRichNodeArray(val: unknown): val is RichNode[] {
  return (
    Array.isArray(val) &&
    val.every(
      (item) =>
        typeof item === 'object' &&
        item !== null &&
        !React.isValidElement(item) &&
        typeof (item as { type?: unknown }).type === 'string'
    )
  );
}

export default function RichText({
  nodes,
  className,
}: {
  nodes?: RichSlot;
  className?: string;
}) {
  if (nodes === undefined || nodes === null || nodes === false) return null;
  const rendered = isRichNodeArray(nodes) ? nodes.map((n, i) => renderRichNode(n, i)) : nodes;
  if (className) {
    return <div className={className}>{rendered}</div>;
  }
  return <>{rendered}</>;
}
