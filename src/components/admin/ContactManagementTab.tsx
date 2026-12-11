'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  deleteContactSubmission,
  fetchAdminContactSubmissions,
  refreshScrollTrigger,
  updateContactSubmission,
  type ContactStatus,
  type ContactSubmissionItem,
} from '@/lib/admin-api';

type StatusFilter = 'ALL' | ContactStatus;

const PAGE_SIZE = 20;

const STATUS_BADGE_CLASSES: Record<ContactStatus, string> = {
  NEW: 'border-rapier-warm-yellow/45 bg-rapier-warm-yellow/15 text-rapier-warm-yellow',
  READ: 'border-sky-400/40 bg-sky-500/15 text-sky-200',
  REPLIED: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200',
  ARCHIVED: 'border-white/25 bg-white/10 text-rapier-whitish/75',
};

const CONTACT_STATUSES: ContactStatus[] = ['NEW', 'READ', 'REPLIED', 'ARCHIVED'];

export interface ContactManagementTabProps {
  onAuthError: () => void;
}

function isUnauthenticatedError(err: unknown): boolean {
  return (
    typeof err === 'object' &&
    err !== null &&
    'isUnauthenticated' in err &&
    Boolean((err as { isUnauthenticated: boolean }).isUnauthenticated)
  );
}

export default function ContactManagementTab({ onAuthError }: ContactManagementTabProps) {
  const [items, setItems] = useState<ContactSubmissionItem[]>([]);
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
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [notesDraft, setNotesDraft] = useState('');

  const loadSubmissions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchAdminContactSubmissions({
        page,
        pageSize: PAGE_SIZE,
        status: statusFilter === 'ALL' ? undefined : statusFilter,
        search: activeSearch || undefined,
      });
      setItems(res.items);
      setTotal(res.total);
      setTotalPages(Math.max(1, res.totalPages));
    } catch (err) {
      if (isUnauthenticatedError(err)) {
        onAuthError();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to load contact enquiries.');
    } finally {
      setLoading(false);
      setTimeout(() => refreshScrollTrigger(), 50);
    }
  }, [page, statusFilter, activeSearch, onAuthError]);

  useEffect(() => {
    void loadSubmissions();
  }, [loadSubmissions]);

  const handleStatusChange = async (id: string, nextStatus: ContactStatus) => {
    setActionBusyId(id);
    setError(null);
    try {
      const updated = await updateContactSubmission(id, { status: nextStatus });
      setItems((prev) => prev.map((row) => (row.id === id ? updated : row)));
    } catch (err) {
      if (isUnauthenticatedError(err)) {
        onAuthError();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to update enquiry status.');
    } finally {
      setActionBusyId(null);
    }
  };

  const handleSaveNotes = async (id: string) => {
    setActionBusyId(id);
    setError(null);
    try {
      const updated = await updateContactSubmission(id, { notes: notesDraft || null });
      setItems((prev) => prev.map((row) => (row.id === id ? updated : row)));
      setEditingNotesId(null);
    } catch (err) {
      if (isUnauthenticatedError(err)) {
        onAuthError();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to save internal notes.');
    } finally {
      setActionBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setActionBusyId(id);
    setError(null);
    try {
      await deleteContactSubmission(id);
      setConfirmDeleteId(null);
      await loadSubmissions();
    } catch (err) {
      if (isUnauthenticatedError(err)) {
        onAuthError();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to delete enquiry.');
    } finally {
      setActionBusyId(null);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    setActiveSearch(searchInput.trim());
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-rapier-secondary p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {(['ALL', ...CONTACT_STATUSES] as StatusFilter[]).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => {
                setStatusFilter(status);
                setPage(1);
              }}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                statusFilter === status
                  ? 'bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] text-white'
                  : 'border border-white/15 text-rapier-whitish hover:border-white/40 hover:text-white'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <form onSubmit={handleSearchSubmit} className="flex w-full gap-2 md:w-auto">
          <input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search name, email, company..."
            className="w-full rounded-full border border-white/15 bg-rapier-primary px-4 py-2 text-xs text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none md:w-64"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
          >
            Search
          </button>
          {activeSearch && (
            <button
              type="button"
              onClick={() => {
                setSearchInput('');
                setActiveSearch('');
                setPage(1);
              }}
              className="cursor-pointer rounded-full border border-white/15 px-3 py-2 text-xs text-rapier-whitish hover:text-white"
            >
              Clear
            </button>
          )}
        </form>
      </div>

      {error && (
        <div className="rounded-xl border border-red-400/40 bg-red-500/15 px-4 py-3 text-sm text-red-200">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-white/10 bg-rapier-secondary p-10 text-center text-sm text-rapier-whitish">
          Loading contact enquiries...
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-rapier-secondary p-10 text-center text-sm text-rapier-whitish">
          No contact enquiries match the current filter.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => {
            const busy = actionBusyId === item.id;
            const isEditingNotes = editingNotesId === item.id;

            return (
              <article
                key={item.id}
                className="rounded-2xl border border-white/10 bg-rapier-secondary p-5 md:p-6"
              >
                <div className="mb-3 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="mb-1.5 flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase ${STATUS_BADGE_CLASSES[item.status]}`}
                      >
                        {item.status}
                      </span>
                      <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[0.7rem] text-rapier-whitish/80">
                        {item.source}
                      </span>
                      <span className="text-xs text-rapier-whitish/65">
                        {new Date(item.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <h3 className="m-0 text-lg font-bold text-white">
                      {item.name}{' '}
                      <span className="text-sm font-normal text-rapier-whitish/80">
                        &lt;{item.email}&gt;
                      </span>
                    </h3>
                    <p className="mt-1 mb-0 text-xs text-rapier-whitish/75">
                      {[item.company, item.phone, item.subject].filter(Boolean).join(' • ') ||
                        'General enquiry'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label={`Status for ${item.name}`}
                      disabled={busy}
                      value={item.status}
                      onChange={(e) =>
                        handleStatusChange(item.id, e.target.value as ContactStatus)
                      }
                      className="rounded-full border border-white/20 bg-rapier-primary px-3 py-1.5 text-xs text-white focus:border-rapier-purple focus:outline-none"
                    >
                      {CONTACT_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>

                    {confirmDeleteId === item.id ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleDelete(item.id)}
                          className="cursor-pointer rounded-full bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500 disabled:opacity-50"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => setConfirmDeleteId(null)}
                          className="cursor-pointer rounded-full border border-white/20 px-3 py-1.5 text-xs text-rapier-whitish hover:text-white"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => setConfirmDeleteId(item.id)}
                        className="cursor-pointer rounded-full border border-red-400/35 px-3 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-500/15 disabled:opacity-50"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>

                <p className="mb-4 whitespace-pre-wrap rounded-xl border border-white/10 bg-rapier-primary/60 p-4 text-sm leading-relaxed text-rapier-whitish">
                  {item.message}
                </p>

                <div className="border-t border-white/10 pt-3">
                  {isEditingNotes ? (
                    <div className="space-y-2">
                      <textarea
                        rows={2}
                        value={notesDraft}
                        onChange={(e) => setNotesDraft(e.target.value)}
                        placeholder="Add internal follow-up notes..."
                        className="w-full rounded-xl border border-white/15 bg-rapier-primary px-3 py-2 text-xs text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none"
                      />
                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleSaveNotes(item.id)}
                          className="cursor-pointer rounded-full bg-rapier-purple px-4 py-1.5 text-xs font-semibold text-white disabled:opacity-50"
                        >
                          Save Notes
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => setEditingNotesId(null)}
                          className="cursor-pointer rounded-full border border-white/20 px-4 py-1.5 text-xs text-rapier-whitish"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-rapier-whitish/75">
                      <span>
                        <strong className="text-white">Notes:</strong>{' '}
                        {item.notes || 'No internal notes yet.'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingNotesId(item.id);
                          setNotesDraft(item.notes ?? '');
                        }}
                        className="cursor-pointer rounded-full border border-white/20 px-3 py-1 text-xs text-white hover:bg-white/10"
                      >
                        {item.notes ? 'Edit notes' : 'Add notes'}
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="flex items-center justify-between text-xs text-rapier-whitish/80">
        <span>
          Total enquiries: <strong className="text-white">{total}</strong>
        </span>
        {totalPages > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="cursor-pointer rounded-full border border-white/20 px-3 py-1.5 disabled:opacity-40"
            >
              Previous
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="cursor-pointer rounded-full border border-white/20 px-3 py-1.5 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
