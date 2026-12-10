'use client';

import React, { useMemo, useState } from 'react';
import RichText from '@/components/RichText';
import type { RichNode } from '@/lib/block-types';

type VisualBlockKind = 'heading' | 'p' | 'list' | 'figure' | 'blockquote';

interface VisualBlock {
  id: string;
  kind: VisualBlockKind;
  headingLevel?: 2 | 3;
  text: string;
  ordered?: boolean;
  src?: string;
  alt?: string;
  caption?: string;
}

interface CompatibilityResult {
  compatible: boolean;
  reasons: string[];
}

function makeBlockId(): string {
  return `blk_${Math.random().toString(36).slice(2, 10)}`;
}

function isPlainStringArray(children: unknown): children is string[] {
  return Array.isArray(children) && children.every((c) => typeof c === 'string');
}

export function checkVisualCompatibility(nodes: RichNode[]): CompatibilityResult {
  const reasons = new Set<string>();

  for (const node of nodes) {
    if (!node || typeof node !== 'object') {
      reasons.add('non-object node');
      continue;
    }

    switch (node.type) {
      case 'p': {
        if (node.className || node.align) {
          reasons.add('paragraph alignment/styling');
        }
        if (!isPlainStringArray(node.children)) {
          reasons.add('inline formatting (links, bold, italic, etc.)');
        }
        break;
      }

      case 'heading': {
        if (node.level !== 2 && node.level !== 3) {
          reasons.add(`heading level h${node.level}`);
        }
        if (node.className || node.align) {
          reasons.add('heading alignment/styling');
        }
        if (!isPlainStringArray(node.children)) {
          reasons.add('heading inline formatting');
        }
        break;
      }

      case 'list': {
        if (node.className) {
          reasons.add('styled list');
        }
        const validItems = node.items.every(
          (item) =>
            Array.isArray(item) &&
            item.length === 1 &&
            item[0]?.type === 'p' &&
            !item[0].className &&
            !item[0].align &&
            isPlainStringArray(item[0].children)
        );
        if (!validItems) {
          reasons.add('rich list items or nested formatting');
        }
        break;
      }

      case 'figure': {
        if (node.className || node.width || node.height || (node.children && node.children.length > 0)) {
          reasons.add('complex figure block');
        }
        if (typeof node.src !== 'string' || node.src.length === 0) {
          reasons.add('figure without direct src');
        }
        if (node.caption && !isPlainStringArray(node.caption)) {
          reasons.add('rich figure caption');
        }
        break;
      }

      case 'blockquote': {
        if (node.className) {
          reasons.add('styled blockquote');
        }
        const validQuote =
          Array.isArray(node.children) &&
          node.children.length === 1 &&
          node.children[0]?.type === 'p' &&
          !node.children[0].className &&
          !node.children[0].align &&
          isPlainStringArray(node.children[0].children);
        if (!validQuote) {
          reasons.add('multi-block or formatted blockquote');
        }
        break;
      }

      default: {
        reasons.add(`${node.type} block`);
        break;
      }
    }
  }

  return {
    compatible: reasons.size === 0,
    reasons: Array.from(reasons),
  };
}

function richNodesToVisualBlocks(nodes: RichNode[]): VisualBlock[] {
  const blocks: VisualBlock[] = [];

  for (const node of nodes) {
    if (node.type === 'heading') {
      blocks.push({
        id: makeBlockId(),
        kind: 'heading',
        headingLevel: node.level === 3 ? 3 : 2,
        text: node.children.filter((c): c is string => typeof c === 'string').join(''),
      });
    } else if (node.type === 'p') {
      blocks.push({
        id: makeBlockId(),
        kind: 'p',
        text: node.children.filter((c): c is string => typeof c === 'string').join(''),
      });
    } else if (node.type === 'list') {
      const lines = node.items.map((item) =>
        item
          .map((child) =>
            child.type === 'p'
              ? child.children.filter((c): c is string => typeof c === 'string').join('')
              : ''
          )
          .filter(Boolean)
          .join(' ')
      );
      blocks.push({
        id: makeBlockId(),
        kind: 'list',
        ordered: Boolean(node.ordered),
        text: lines.join('\n'),
      });
    } else if (node.type === 'figure') {
      blocks.push({
        id: makeBlockId(),
        kind: 'figure',
        src: node.src || '',
        alt: node.alt || '',
        caption: node.caption
          ? node.caption.filter((c): c is string => typeof c === 'string').join('')
          : '',
        text: '',
      });
    } else if (node.type === 'blockquote') {
      const quoteText = node.children
        .map((child) =>
          child.type === 'p'
            ? child.children.filter((c): c is string => typeof c === 'string').join('')
            : ''
        )
        .filter(Boolean)
        .join('\n');
      blocks.push({
        id: makeBlockId(),
        kind: 'blockquote',
        text: quoteText,
      });
    }
  }

  return blocks;
}

function visualBlocksToRichNodes(blocks: VisualBlock[]): RichNode[] {
  return blocks.map((block): RichNode => {
    switch (block.kind) {
      case 'heading':
        return {
          type: 'heading',
          level: block.headingLevel === 3 ? 3 : 2,
          children: [block.text],
        };
      case 'p':
        return {
          type: 'p',
          children: [block.text],
        };
      case 'list': {
        const items = block.text
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean)
          .map((line): RichNode[] => [{ type: 'p', children: [line] }]);
        return {
          type: 'list',
          ordered: Boolean(block.ordered),
          items: items.length > 0 ? items : [[{ type: 'p', children: [''] }]],
        };
      }
      case 'figure':
        return {
          type: 'figure',
          src: block.src?.trim() || '',
          alt: block.alt?.trim() || '',
          ...(block.caption && block.caption.trim()
            ? { caption: [block.caption.trim()] }
            : {}),
        };
      case 'blockquote':
        return {
          type: 'blockquote',
          children: [{ type: 'p', children: [block.text] }],
        };
    }
  });
}

function validateRichNodeArrayJson(raw: string): {
  valid: boolean;
  nodes?: RichNode[];
  error?: string;
} {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    return {
      valid: false,
      error: err instanceof Error ? `Invalid JSON syntax: ${err.message}` : 'Invalid JSON syntax',
    };
  }

  if (!Array.isArray(parsed)) {
    return { valid: false, error: 'Body JSON must be a top-level array of RichNode objects.' };
  }

  if (parsed.length === 0) {
    return { valid: false, error: 'Body must contain at least one RichNode block.' };
  }

  for (let i = 0; i < parsed.length; i += 1) {
    const item = parsed[i];
    if (
      typeof item !== 'object' ||
      item === null ||
      Array.isArray(item) ||
      typeof (item as { type?: unknown }).type !== 'string' ||
      (item as { type: string }).type.trim().length === 0
    ) {
      return {
        valid: false,
        error: `Item at index ${i} must be an object with a non-empty string "type" property.`,
      };
    }
  }

  return { valid: true, nodes: parsed as RichNode[] };
}

export interface AdminRichBodyEditorProps {
  initialNodes: RichNode[];
  isExistingPost: boolean;
  onChange: (state: { nodes: RichNode[]; isDirty: boolean; isValid: boolean; error?: string }) => void;
}

export default function AdminRichBodyEditor({
  initialNodes,
  isExistingPost,
  onChange,
}: AdminRichBodyEditorProps) {
  const initialCompatibility = useMemo(
    () => checkVisualCompatibility(initialNodes),
    [initialNodes]
  );

  const [mode, setMode] = useState<'visual' | 'json' | 'preview'>(() =>
    isExistingPost && !initialCompatibility.compatible ? 'json' : 'visual'
  );
  const [visualBlocks, setVisualBlocks] = useState<VisualBlock[]>(() =>
    initialCompatibility.compatible ? richNodesToVisualBlocks(initialNodes) : []
  );
  const [jsonText, setJsonText] = useState<string>(() => JSON.stringify(initialNodes, null, 2));
  const [jsonError, setJsonError] = useState<string | undefined>(undefined);
  const [currentNodes, setCurrentNodes] = useState<RichNode[]>(initialNodes);
  const [isDirty, setIsDirty] = useState(false);
  const [confirmSimplify, setConfirmSimplify] = useState(false);

  const currentCompatibility = useMemo(
    () => checkVisualCompatibility(currentNodes),
    [currentNodes]
  );

  const commitVisualBlocks = (nextBlocks: VisualBlock[]) => {
    setVisualBlocks(nextBlocks);
    const nextNodes = visualBlocksToRichNodes(nextBlocks);
    setCurrentNodes(nextNodes);
    setJsonText(JSON.stringify(nextNodes, null, 2));
    setJsonError(undefined);
    setIsDirty(true);
    onChange({
      nodes: nextNodes,
      isDirty: true,
      isValid: nextNodes.length > 0,
      error: nextNodes.length === 0 ? 'Body must contain at least one block.' : undefined,
    });
  };

  const handleJsonChange = (nextRaw: string) => {
    setJsonText(nextRaw);
    setIsDirty(true);
    const validation = validateRichNodeArrayJson(nextRaw);
    if (validation.valid && validation.nodes) {
      setJsonError(undefined);
      setCurrentNodes(validation.nodes);
      onChange({
        nodes: validation.nodes,
        isDirty: true,
        isValid: true,
      });
    } else {
      setJsonError(validation.error);
      onChange({
        nodes: currentNodes,
        isDirty: true,
        isValid: false,
        error: validation.error,
      });
    }
  };

  const handleSwitchMode = (targetMode: 'visual' | 'json' | 'preview') => {
    if (targetMode === mode) return;

    if (targetMode === 'visual') {
      if (mode === 'json' && jsonError) {
        return;
      }
      if (!currentCompatibility.compatible && !confirmSimplify) {
        setConfirmSimplify(true);
        return;
      }
      setConfirmSimplify(false);
      setVisualBlocks(richNodesToVisualBlocks(currentNodes));
      setMode('visual');
      return;
    }

    if (targetMode === 'json') {
      setConfirmSimplify(false);
      if (mode === 'visual') {
        setJsonText(JSON.stringify(currentNodes, null, 2));
        setJsonError(undefined);
      }
      setMode('json');
      return;
    }

    if (targetMode === 'preview') {
      if (mode === 'json' && jsonError) return;
      setConfirmSimplify(false);
      setMode('preview');
    }
  };

  const addVisualBlock = (kind: VisualBlockKind) => {
    const newBlock: VisualBlock =
      kind === 'heading'
        ? { id: makeBlockId(), kind: 'heading', headingLevel: 2, text: '' }
        : kind === 'p'
          ? { id: makeBlockId(), kind: 'p', text: '' }
          : kind === 'list'
            ? { id: makeBlockId(), kind: 'list', ordered: false, text: '' }
            : kind === 'figure'
              ? { id: makeBlockId(), kind: 'figure', src: '', alt: '', caption: '', text: '' }
              : { id: makeBlockId(), kind: 'blockquote', text: '' };
    commitVisualBlocks([...visualBlocks, newBlock]);
  };

  const updateVisualBlock = (id: string, patch: Partial<VisualBlock>) => {
    commitVisualBlocks(
      visualBlocks.map((b) => (b.id === id ? { ...b, ...patch } : b))
    );
  };

  const moveVisualBlock = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= visualBlocks.length) return;
    const next = [...visualBlocks];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    commitVisualBlocks(next);
  };

  const removeVisualBlock = (id: string) => {
    commitVisualBlocks(visualBlocks.filter((b) => b.id !== id));
  };

  return (
    <div className="rounded-xl border border-white/15 bg-rapier-primary/70 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-sm font-semibold text-white">Article Body (RichNode[])</span>
          <span className="ml-2 text-xs text-rapier-whitish/70">
            {isDirty ? 'Modified' : 'Original preserved verbatim'}
          </span>
        </div>

        <div className="inline-flex rounded-lg border border-white/15 bg-rapier-secondary p-1">
          <button
            type="button"
            onClick={() => handleSwitchMode('visual')}
            disabled={mode === 'json' && Boolean(jsonError)}
            className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
              mode === 'visual'
                ? 'bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] text-white'
                : 'text-rapier-whitish hover:text-white'
            }`}
          >
            Visual Blocks
          </button>
          <button
            type="button"
            onClick={() => handleSwitchMode('json')}
            className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              mode === 'json'
                ? 'bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] text-white'
                : 'text-rapier-whitish hover:text-white'
            }`}
          >
            JSON Mode
          </button>
          <button
            type="button"
            onClick={() => handleSwitchMode('preview')}
            disabled={mode === 'json' && Boolean(jsonError)}
            className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
              mode === 'preview'
                ? 'bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] text-white'
                : 'text-rapier-whitish hover:text-white'
            }`}
          >
            Preview
          </button>
        </div>
      </div>

      {!currentCompatibility.compatible && mode === 'json' && (
        <div className="mb-3 rounded-lg border border-rapier-warm-yellow/40 bg-rapier-warm-yellow/10 px-3.5 py-2.5 text-xs text-rapier-warm-yellow">
          <strong>Compatibility Guard active:</strong> This article contains rich formatting outside
          Visual Mode&apos;s simple subset ({currentCompatibility.reasons.join(', ')}). Defaulted to
          JSON Mode so metadata edits never truncate or strip existing article content.
        </div>
      )}

      {confirmSimplify && (
        <div className="mb-3 rounded-lg border border-red-400/50 bg-red-500/15 p-3 text-xs text-red-100">
          <p className="mb-2 font-semibold">
            Warning: Switching to Visual Blocks Mode will omit unsupported rich nodes/inline formatting (
            {currentCompatibility.reasons.join(', ')}).
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                const converted = richNodesToVisualBlocks(currentNodes);
                setConfirmSimplify(false);
                setMode('visual');
                commitVisualBlocks(converted);
              }}
              className="cursor-pointer rounded-md bg-red-600 px-3 py-1 font-semibold text-white hover:bg-red-500"
            >
              Convert Anyway
            </button>
            <button
              type="button"
              onClick={() => setConfirmSimplify(false)}
              className="cursor-pointer rounded-md border border-white/25 px-3 py-1 font-semibold text-white hover:bg-white/10"
            >
              Stay in JSON Mode
            </button>
          </div>
        </div>
      )}

      {mode === 'visual' && (
        <div className="space-y-3">
          {visualBlocks.length === 0 && (
            <div className="rounded-lg border border-dashed border-white/20 p-4 text-center text-sm text-rapier-whitish/70">
              No body blocks yet. Add a Heading, Paragraph, List, Image, or Quote below.
            </div>
          )}

          {visualBlocks.map((block, index) => (
            <div
              key={block.id}
              className="rounded-lg border border-white/15 bg-rapier-secondary/80 p-3"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-rapier-blue px-2 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wide text-rapier-warm-yellow">
                    {block.kind === 'heading'
                      ? `Heading H${block.headingLevel ?? 2}`
                      : block.kind === 'p'
                        ? 'Paragraph'
                        : block.kind === 'list'
                          ? block.ordered
                            ? 'Ordered List'
                            : 'Bullet List'
                          : block.kind === 'figure'
                            ? 'Image (Figure)'
                            : 'Quote'}
                  </span>
                  {block.kind === 'heading' && (
                    <select
                      aria-label="Heading level"
                      value={block.headingLevel ?? 2}
                      onChange={(e) =>
                        updateVisualBlock(block.id, {
                          headingLevel: Number(e.target.value) === 3 ? 3 : 2,
                        })
                      }
                      className="rounded border border-white/20 bg-rapier-primary px-2 py-0.5 text-xs text-white"
                    >
                      <option value={2}>H2</option>
                      <option value={3}>H3</option>
                    </select>
                  )}
                  {block.kind === 'list' && (
                    <label className="flex items-center gap-1.5 text-xs text-rapier-whitish">
                      <input
                        type="checkbox"
                        checked={Boolean(block.ordered)}
                        onChange={(e) =>
                          updateVisualBlock(block.id, { ordered: e.target.checked })
                        }
                      />
                      Numbered
                    </label>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveVisualBlock(index, -1)}
                    disabled={index === 0}
                    title="Move up"
                    className="cursor-pointer rounded border border-white/15 px-2 py-0.5 text-xs text-white/80 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    onClick={() => moveVisualBlock(index, 1)}
                    disabled={index === visualBlocks.length - 1}
                    title="Move down"
                    className="cursor-pointer rounded border border-white/15 px-2 py-0.5 text-xs text-white/80 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    onClick={() => removeVisualBlock(block.id)}
                    title="Remove block"
                    className="cursor-pointer rounded border border-red-400/30 px-2 py-0.5 text-xs text-red-300 hover:bg-red-500/20"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {block.kind === 'heading' && (
                <input
                  type="text"
                  value={block.text}
                  onChange={(e) => updateVisualBlock(block.id, { text: e.target.value })}
                  placeholder="Heading text..."
                  className="w-full rounded-lg border border-white/15 bg-rapier-primary px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
                />
              )}

              {(block.kind === 'p' || block.kind === 'blockquote') && (
                <textarea
                  rows={block.kind === 'p' ? 3 : 2}
                  value={block.text}
                  onChange={(e) => updateVisualBlock(block.id, { text: e.target.value })}
                  placeholder={
                    block.kind === 'blockquote' ? 'Quote text...' : 'Paragraph text...'
                  }
                  className="w-full rounded-lg border border-white/15 bg-rapier-primary px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
                />
              )}

              {block.kind === 'list' && (
                <textarea
                  rows={4}
                  value={block.text}
                  onChange={(e) => updateVisualBlock(block.id, { text: e.target.value })}
                  placeholder="One list item per line..."
                  className="w-full rounded-lg border border-white/15 bg-rapier-primary px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
                />
              )}

              {block.kind === 'figure' && (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    type="text"
                    value={block.src || ''}
                    onChange={(e) => updateVisualBlock(block.id, { src: e.target.value })}
                    placeholder="Image URL (https://... or /wp-content/...)"
                    className="w-full rounded-lg border border-white/15 bg-rapier-primary px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none sm:col-span-2"
                  />
                  <input
                    type="text"
                    value={block.alt || ''}
                    onChange={(e) => updateVisualBlock(block.id, { alt: e.target.value })}
                    placeholder="Alt text"
                    className="w-full rounded-lg border border-white/15 bg-rapier-primary px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
                  />
                  <input
                    type="text"
                    value={block.caption || ''}
                    onChange={(e) => updateVisualBlock(block.id, { caption: e.target.value })}
                    placeholder="Optional caption"
                    className="w-full rounded-lg border border-white/15 bg-rapier-primary px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
                  />
                </div>
              )}
            </div>
          ))}

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-rapier-whitish/70">Add block:</span>
            <button
              type="button"
              onClick={() => addVisualBlock('heading')}
              className="cursor-pointer rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-white hover:border-rapier-purple hover:bg-rapier-purple/20"
            >
              + Heading
            </button>
            <button
              type="button"
              onClick={() => addVisualBlock('p')}
              className="cursor-pointer rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-white hover:border-rapier-purple hover:bg-rapier-purple/20"
            >
              + Paragraph
            </button>
            <button
              type="button"
              onClick={() => addVisualBlock('list')}
              className="cursor-pointer rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-white hover:border-rapier-purple hover:bg-rapier-purple/20"
            >
              + Bullet List
            </button>
            <button
              type="button"
              onClick={() => addVisualBlock('figure')}
              className="cursor-pointer rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-white hover:border-rapier-purple hover:bg-rapier-purple/20"
            >
              + Image
            </button>
            <button
              type="button"
              onClick={() => addVisualBlock('blockquote')}
              className="cursor-pointer rounded-full border border-white/20 px-3 py-1 text-xs font-medium text-white hover:border-rapier-purple hover:bg-rapier-purple/20"
            >
              + Quote
            </button>
          </div>
        </div>
      )}

      {mode === 'json' && (
        <div>
          <textarea
            rows={14}
            spellCheck={false}
            value={jsonText}
            onChange={(e) => handleJsonChange(e.target.value)}
            aria-label="RichNode JSON body editor"
            className="w-full rounded-lg border border-white/20 bg-[#0c0817] p-3 font-mono text-xs leading-relaxed text-rapier-light-white focus:border-rapier-purple focus:outline-none"
          />
          {jsonError ? (
            <p className="mt-2 text-xs font-medium text-red-400">{jsonError}</p>
          ) : (
            <p className="mt-2 text-xs text-emerald-400">
              Valid RichNode[] JSON ({currentNodes.length} top-level block
              {currentNodes.length === 1 ? '' : 's'}).
            </p>
          )}
        </div>
      )}

      {mode === 'preview' && (
        <div className="max-h-[420px] overflow-y-auto rounded-lg border border-white/15 bg-rapier-primary p-5">
          <div className="rapier-article-prose text-base">
            <RichText nodes={currentNodes} />
          </div>
        </div>
      )}
    </div>
  );
}
