'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import AdminRichBodyEditor from '@/components/admin/AdminRichBodyEditor';
import {
  createNewsPost,
  slugifyText,
  updateNewsPost,
  uploadNewsCoverImage,
  type AdminNewsPost,
  type PostStatus,
} from '@/lib/admin-api';
import type { RichNode } from '@/lib/block-types';

const BADGE_OPTIONS = ['NEWS', 'INSIGHT', 'AWARDS', 'PRESS RELEASES', 'UNCATEGORIZED'] as const;
const STATUS_OPTIONS: PostStatus[] = ['DRAFT', 'PUBLISHED', 'ARCHIVED'];

function toDatetimeLocalValue(iso?: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export interface NewsEditorModalProps {
  post: AdminNewsPost | null;
  onClose: () => void;
  onSaved: (saved: AdminNewsPost) => void;
  onAuthError: () => void;
}

export default function NewsEditorModal({
  post,
  onClose,
  onSaved,
  onAuthError,
}: NewsEditorModalProps) {
  const isEditing = Boolean(post);
  const [mounted, setMounted] = useState(false);

  const [title, setTitle] = useState(post?.title ?? '');
  const [slug, setSlug] = useState(post?.slug ?? '');
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(Boolean(post));
  const [badge, setBadge] = useState(post?.badge ?? 'NEWS');
  const [status, setStatus] = useState<PostStatus>(post?.status ?? 'DRAFT');
  const [featured, setFeatured] = useState(post?.featured ?? false);
  const [author, setAuthor] = useState(post?.author ?? 'Maxx Business Media ');
  const [publishedAt, setPublishedAt] = useState(
    post ? toDatetimeLocalValue(post.publishedAt) : toDatetimeLocalValue(new Date().toISOString())
  );
  const [coverImage, setCoverImage] = useState(post?.coverImage ?? '');
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? '');
  const [metaTitle, setMetaTitle] = useState(post?.metaTitle ?? '');
  const [metaDescription, setMetaDescription] = useState(post?.metaDescription ?? '');
  const [tagsText, setTagsText] = useState((post?.tags ?? []).join(', '));

  const initialBody: RichNode[] =
    post && Array.isArray(post.body) && post.body.length > 0
      ? post.body
      : [{ type: 'p', children: [''] }];

  const [bodyState, setBodyState] = useState<{
    nodes: RichNode[];
    isDirty: boolean;
    isValid: boolean;
    error?: string;
  }>({
    nodes: initialBody,
    isDirty: false,
    isValid: true,
  });

  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !saving) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, saving]);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (!isEditing && !slugManuallyEdited) {
      setSlug(slugifyText(value));
    }
  };

  const handleCoverFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setError('Cover image file size must be 10 MB or smaller.');
      return;
    }

    setError(null);
    setUploadingImage(true);
    try {
      const uploaded = await uploadNewsCoverImage(file);
      setCoverImage(uploaded.url);
    } catch (err) {
      if (
        typeof err === 'object' &&
        err !== null &&
        'isUnauthenticated' in err &&
        (err as { isUnauthenticated: boolean }).isUnauthenticated
      ) {
        onAuthError();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to upload cover image.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (title.trim().length < 2) {
      setError('Title must be at least 2 characters.');
      return;
    }

    if (!bodyState.isValid) {
      setError(bodyState.error || 'Article body contains invalid RichNode[] JSON.');
      return;
    }

    if (bodyState.nodes.length === 0) {
      setError('Article body must contain at least one block.');
      return;
    }

    const tags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const parsedPublishedAt = publishedAt.trim()
      ? new Date(publishedAt).toISOString()
      : undefined;

    if (publishedAt.trim() && parsedPublishedAt === 'Invalid Date') {
      setError('Published date is invalid.');
      return;
    }

    setSaving(true);
    try {
      let saved: AdminNewsPost;
      if (isEditing && post) {
        saved = await updateNewsPost(post.id, {
          title: title.trim(),
          slug: slug.trim() || undefined,
          badge,
          category: badge,
          status,
          featured,
          author: author.trim() || null,
          publishedAt: parsedPublishedAt,
          coverImage: coverImage.trim() || null,
          excerpt: excerpt.trim() || null,
          metaTitle: metaTitle.trim() || null,
          metaDescription: metaDescription.trim() || null,
          tags,
          ...(bodyState.isDirty ? { body: bodyState.nodes } : {}),
        });
      } else {
        saved = await createNewsPost({
          title: title.trim(),
          slug: slug.trim() || undefined,
          badge,
          category: badge,
          status,
          featured,
          author,
          publishedAt: parsedPublishedAt,
          coverImage,
          excerpt,
          metaTitle,
          metaDescription,
          tags,
          body: bodyState.nodes,
        });
      }
      onSaved(saved);
    } catch (err) {
      if (
        typeof err === 'object' &&
        err !== null &&
        'isUnauthenticated' in err &&
        (err as { isUnauthenticated: boolean }).isUnauthenticated
      ) {
        onAuthError();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to save news post.');
    } finally {
      setSaving(false);
    }
  };

  if (!mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[2000] flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="news-editor-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      }}
    >
      <div className="my-4 w-full max-w-4xl rounded-2xl border border-white/15 bg-rapier-secondary p-6 text-white shadow-2xl md:p-8">
        <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h2 id="news-editor-title" className="m-0 text-2xl font-bold text-white">
              {isEditing ? 'Edit News Post' : 'Create News Post'}
            </h2>
            {isEditing && post && (
              <p className="mt-1 mb-0 text-xs text-rapier-whitish/70">
                ID: {post.id} &middot; Slug: /news/{post.slug}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close editor"
            className="cursor-pointer rounded-full border border-white/20 px-4 py-1.5 text-sm font-medium text-white hover:bg-white/10"
          >
            Close
          </button>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-red-400/40 bg-red-500/15 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Article headline"
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Slug (URL path)
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => {
                  setSlugManuallyEdited(true);
                  setSlug(e.target.value);
                }}
                placeholder="auto-generated-from-title"
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Badge / Category
              </label>
              <select
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white focus:border-rapier-purple focus:outline-none"
              >
                {(BADGE_OPTIONS.includes(badge as (typeof BADGE_OPTIONS)[number])
                  ? BADGE_OPTIONS
                  : [...BADGE_OPTIONS, badge]
                ).map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as PostStatus)}
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white focus:border-rapier-purple focus:outline-none"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Published Date
              </label>
              <input
                type="datetime-local"
                value={publishedAt}
                onChange={(e) => setPublishedAt(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Author
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Maxx Business Media "
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div className="flex items-end pb-2">
              <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-white">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="h-4 w-4 accent-rapier-warm-yellow"
                />
                <span>Featured article (highlighted at top of /news)</span>
              </label>
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Cover Image URL
              </label>
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <input
                  type="text"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="/wp-content/uploads/... or https://res.cloudinary.com/..."
                  className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
                />
                <label
                  className={`inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 ${
                    uploadingImage ? 'pointer-events-none opacity-60' : ''
                  }`}
                >
                  <input
                    type="file"
                    accept="image/*,.jpg,.jpeg,.png,.webp,.gif,.avif,.svg"
                    onChange={handleCoverFileChange}
                    disabled={uploadingImage || saving}
                    className="sr-only"
                  />
                  {uploadingImage ? 'Uploading...' : 'Upload Image'}
                </label>
              </div>

              {coverImage.trim() && (
                <div className="mt-3 flex items-center gap-4 rounded-xl border border-white/10 bg-rapier-primary/60 p-3">
                  <img
                    src={coverImage.trim()}
                    alt="Cover preview"
                    className="h-16 w-28 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="m-0 truncate text-xs text-rapier-whitish">
                      {coverImage.trim()}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCoverImage('')}
                    className="cursor-pointer rounded-full border border-white/20 px-3 py-1 text-xs text-rapier-whitish hover:border-white/50 hover:text-white"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Excerpt
              </label>
              <textarea
                rows={2}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Short summary shown on news listing cards"
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Meta Title (SEO)
              </label>
              <input
                type="text"
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                placeholder="Optional SEO title"
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Tags (comma-separated)
              </label>
              <input
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder="events, exhibitions, sustainability"
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Meta Description (SEO)
              </label>
              <textarea
                rows={2}
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                placeholder="Optional SEO description"
                className="w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
              />
            </div>
          </div>

          <AdminRichBodyEditor
            initialNodes={initialBody}
            isExistingPost={isEditing}
            onChange={setBodyState}
          />

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="cursor-pointer rounded-full border border-white/25 px-6 py-2.5 text-sm font-semibold text-white hover:bg-white/10 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || uploadingImage || !bodyState.isValid}
              className="cursor-pointer rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-7 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving
                ? 'Saving...'
                : isEditing
                  ? 'Save Changes'
                  : 'Create News Post'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
