'use client';

import React, { useCallback, useEffect, useState } from 'react';
import NewsEditorModal from '@/components/admin/NewsEditorModal';
import {
  deleteNewsPost,
  fetchAdminNewsPost,
  fetchAdminNewsPosts,
  refreshScrollTrigger,
  updateNewsPost,
  type AdminNewsPost,
  type PostStatus,
} from '@/lib/admin-api';

type StatusFilter = 'ALL' | PostStatus;

const PAGE_SIZE = 15;

export interface NewsManagementTabProps {
  onAuthError: () => void;
}

export default function NewsManagementTab({ onAuthError }: NewsManagementTabProps) {
  const [posts, setPosts] = useState<AdminNewsPost[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [searchInput, setSearchInput] = useState('');
  const [activeSearch, setActiveSearch] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionBusyId, setActionBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<AdminNewsPost | null>(null);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchAdminNewsPosts({
        page,
        pageSize: PAGE_SIZE,
        status: statusFilter === 'ALL' ? undefined : statusFilter,
        search: activeSearch || undefined,
      });
      setPosts(res.items);
      setTotal(res.total);
      setTotalPages(Math.max(1, res.totalPages));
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
      setError(err instanceof Error ? err.message : 'Failed to load news posts.');
    } finally {
      setLoading(false);
      setTimeout(() => refreshScrollTrigger(), 50);
    }
  }, [page, statusFilter, activeSearch, onAuthError]);

  useEffect(() => {
    void loadPosts();
  }, [loadPosts]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    setActiveSearch(searchInput.trim());
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setActiveSearch('');
    setPage(1);
  };

  const handleOpenCreate = () => {
    setEditingPost(null);
    setEditorOpen(true);
    refreshScrollTrigger();
  };

  const handleOpenEdit = async (post: AdminNewsPost) => {
    setActionBusyId(post.id);
    setError(null);
    try {
      const fresh = await fetchAdminNewsPost(post.id);
      setEditingPost(fresh ?? post);
      setEditorOpen(true);
      refreshScrollTrigger();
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
      setError(err instanceof Error ? err.message : 'Failed to load post details.');
    } finally {
      setActionBusyId(null);
    }
  };

  const handleTogglePublish = async (post: AdminNewsPost) => {
    setActionBusyId(post.id);
    setError(null);
    const nextStatus: PostStatus = post.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
    try {
      const updated = await updateNewsPost(post.id, { status: nextStatus });
      setPosts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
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
      setError(err instanceof Error ? err.message : 'Failed to update post status.');
    } finally {
      setActionBusyId(null);
      refreshScrollTrigger();
    }
  };

  const handleDelete = async (id: string) => {
    setActionBusyId(id);
    setError(null);
    try {
      await deleteNewsPost(id);
      setConfirmDeleteId(null);
      await loadPosts();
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
      setError(err instanceof Error ? err.message : 'Failed to delete news post.');
    } finally {
      setActionBusyId(null);
    }
  };

  const statusBadgeClass = (status: PostStatus) => {
    switch (status) {
      case 'PUBLISHED':
        return 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300';
      case 'DRAFT':
        return 'border-rapier-warm-yellow/40 bg-rapier-warm-yellow/15 text-rapier-warm-yellow';
      case 'ARCHIVED':
        return 'border-white/20 bg-white/10 text-rapier-whitish';
    }
  };

  return (
    <section aria-label="News posts management">
      {/* Toolbar */}
      <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-white/10 bg-rapier-secondary/90 p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <form onSubmit={handleSearchSubmit} className="flex flex-1 gap-2">
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search news title, slug, or excerpt..."
              aria-label="Search news posts"
              className="w-full max-w-md rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-xl border border-white/20 bg-rapier-blue px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rapier-dark-purple"
            >
              Search
            </button>
            {activeSearch && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="cursor-pointer rounded-xl border border-white/15 px-3 py-2.5 text-xs font-medium text-rapier-whitish hover:bg-white/10"
              >
                Clear
              </button>
            )}
          </form>

          <div className="flex flex-wrap items-center gap-1.5">
            {(['ALL', 'PUBLISHED', 'DRAFT', 'ARCHIVED'] as StatusFilter[]).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => {
                  setStatusFilter(st);
                  setPage(1);
                }}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  statusFilter === st
                    ? 'bg-rapier-warm-yellow text-rapier-primary'
                    : 'border border-white/15 bg-rapier-primary/60 text-rapier-whitish hover:border-white/30 hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleOpenCreate}
          className="cursor-pointer rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-opacity hover:opacity-90"
        >
          + New Post
        </button>
      </div>

      {error && (
        <div className="mb-5 rounded-xl border border-red-400/40 bg-red-500/15 px-4 py-3 text-sm text-red-200">
          {error}
        </div>
      )}

      {/* Results meta */}
      <div className="mb-3 flex items-center justify-between text-xs text-rapier-whitish/80">
        <span>
          Showing {posts.length} of {total} news post{total === 1 ? '' : 's'}
          {activeSearch ? ` matching "${activeSearch}"` : ''}
        </span>
        <span>
          Page {page} of {totalPages}
        </span>
      </div>

      {/* Table / List */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-rapier-secondary/80">
        {loading ? (
          <div className="p-10 text-center text-sm text-rapier-whitish">
            Loading news posts...
          </div>
        ) : posts.length === 0 ? (
          <div className="p-10 text-center text-sm text-rapier-whitish">
            No news posts found for the selected filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-rapier-primary/60 text-xs font-semibold uppercase tracking-wider text-rapier-whitish/80">
                  <th className="px-4 py-3.5">Title &amp; Slug</th>
                  <th className="px-4 py-3.5">Badge</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Published</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {posts.map((post) => {
                  const busy = actionBusyId === post.id;
                  const confirmingDelete = confirmDeleteId === post.id;
                  return (
                    <tr
                      key={post.id}
                      className="transition-colors hover:bg-white/[0.03]"
                    >
                      <td className="max-w-md px-4 py-3.5 align-top">
                        <div className="flex items-start gap-2">
                          {post.featured && (
                            <span
                              title="Featured post"
                              className="mt-0.5 shrink-0 text-rapier-warm-yellow"
                            >
                              ★
                            </span>
                          )}
                          <div className="min-w-0">
                            <div className="font-semibold text-white">{post.title}</div>
                            <div className="mt-0.5 truncate text-xs text-rapier-whitish/65">
                              /news/{post.slug}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-3.5 align-top">
                        <span className="inline-flex bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-2.5 py-1 font-[Mulish,sans-serif] text-[0.7rem] font-semibold uppercase text-white">
                          {post.badge}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 align-top">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusBadgeClass(
                            post.status
                          )}`}
                        >
                          {post.status}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-4 py-3.5 align-top text-xs text-rapier-whitish">
                        {post.dateFormatted ||
                          new Date(post.publishedAt).toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                      </td>

                      <td className="px-4 py-3.5 text-right align-top">
                        {confirmingDelete ? (
                          <div className="inline-flex flex-wrap items-center justify-end gap-2">
                            <span className="text-xs text-red-300">Delete post?</span>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => handleDelete(post.id)}
                              className="cursor-pointer rounded-lg bg-red-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-500 disabled:opacity-50"
                            >
                              {busy ? 'Deleting...' : 'Confirm'}
                            </button>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => setConfirmDeleteId(null)}
                              className="cursor-pointer rounded-lg border border-white/20 px-2.5 py-1 text-xs text-white hover:bg-white/10"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="inline-flex flex-wrap items-center justify-end gap-2">
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => handleTogglePublish(post)}
                              className="cursor-pointer rounded-lg border border-white/20 px-2.5 py-1 text-xs font-medium text-white hover:border-rapier-warm-yellow hover:text-rapier-warm-yellow disabled:opacity-50"
                            >
                              {post.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}
                            </button>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => handleOpenEdit(post)}
                              className="cursor-pointer rounded-lg border border-white/20 bg-rapier-blue/70 px-2.5 py-1 text-xs font-medium text-white hover:bg-rapier-blue disabled:opacity-50"
                            >
                              Edit
                            </button>
                            {post.status === 'PUBLISHED' && (
                              <a
                                href={`/news/${post.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-lg border border-white/20 px-2.5 py-1 text-xs font-medium text-rapier-whitish no-underline hover:border-white/50 hover:text-white"
                              >
                                View ↗
                              </a>
                            )}
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => setConfirmDeleteId(post.id)}
                              className="cursor-pointer rounded-lg border border-red-400/30 px-2.5 py-1 text-xs font-medium text-red-300 hover:bg-red-500/20 disabled:opacity-50"
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-5 flex items-center justify-between gap-4">
          <button
            type="button"
            disabled={page <= 1 || loading}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="cursor-pointer rounded-full border border-white/25 px-5 py-2 text-xs font-semibold text-white hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ← Previous
          </button>
          <span className="text-xs text-rapier-whitish">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages || loading}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="cursor-pointer rounded-full border border-white/25 px-5 py-2 text-xs font-semibold text-white hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next →
          </button>
        </div>
      )}

      {editorOpen && (
        <NewsEditorModal
          post={editingPost}
          onClose={() => {
            setEditorOpen(false);
            setEditingPost(null);
            refreshScrollTrigger();
          }}
          onSaved={() => {
            setEditorOpen(false);
            setEditingPost(null);
            void loadPosts();
          }}
          onAuthError={onAuthError}
        />
      )}
    </section>
  );
}
