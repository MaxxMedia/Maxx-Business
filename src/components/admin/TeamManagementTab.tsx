'use client';

import React, { useCallback, useEffect, useState } from 'react';
import TeamMemberModal from '@/components/admin/TeamMemberModal';
import {
  deleteTeamMember,
  fetchAdminTeamMember,
  fetchAdminTeamMembers,
  refreshScrollTrigger,
  updateTeamMember,
  type AdminTeamMember,
} from '@/lib/admin-api';

type TeamStatusFilter = 'ALL' | 'ACTIVE' | 'HIDDEN';

const PAGE_SIZE = 20;

export interface TeamManagementTabProps {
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

/** Admin panel for adding, editing, ordering, and toggling /team members. */
export default function TeamManagementTab({ onAuthError }: TeamManagementTabProps) {
  const [members, setMembers] = useState<AdminTeamMember[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState<TeamStatusFilter>('ALL');
  const [searchInput, setSearchInput] = useState('');
  const [activeSearch, setActiveSearch] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionBusyId, setActionBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<AdminTeamMember | null>(null);

  const loadMembers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchAdminTeamMembers({
        page,
        pageSize: PAGE_SIZE,
        isActive: statusFilter === 'ALL' ? undefined : statusFilter === 'ACTIVE',
        search: activeSearch || undefined,
      });
      setMembers(res.items);
      setTotal(res.total);
      setTotalPages(Math.max(1, res.totalPages));
    } catch (err) {
      if (isUnauthenticatedError(err)) {
        onAuthError();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to load team members.');
    } finally {
      setLoading(false);
      setTimeout(() => refreshScrollTrigger(), 50);
    }
  }, [page, statusFilter, activeSearch, onAuthError]);

  useEffect(() => {
    void loadMembers();
  }, [loadMembers]);

  const handleOpenCreate = () => {
    setEditingMember(null);
    setModalOpen(true);
    refreshScrollTrigger();
  };

  const handleOpenEdit = async (member: AdminTeamMember) => {
    setActionBusyId(member.id);
    setError(null);
    try {
      const fresh = await fetchAdminTeamMember(member.id);
      setEditingMember(fresh ?? member);
      setModalOpen(true);
      refreshScrollTrigger();
    } catch (err) {
      if (isUnauthenticatedError(err)) {
        onAuthError();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to load teammate details.');
    } finally {
      setActionBusyId(null);
    }
  };

  const handleToggleActive = async (member: AdminTeamMember) => {
    setActionBusyId(member.id);
    setError(null);
    try {
      const updated = await updateTeamMember(member.id, { isActive: !member.isActive });
      setMembers((prev) => prev.map((m) => (m.id === member.id ? updated : m)));
    } catch (err) {
      if (isUnauthenticatedError(err)) {
        onAuthError();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to update visibility.');
    } finally {
      setActionBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setActionBusyId(id);
    setError(null);
    try {
      await deleteTeamMember(id);
      setConfirmDeleteId(null);
      await loadMembers();
    } catch (err) {
      if (isUnauthenticatedError(err)) {
        onAuthError();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to delete teammate.');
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
      <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-rapier-secondary p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {(['ALL', 'ACTIVE', 'HIDDEN'] as TeamStatusFilter[]).map((status) => (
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

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <form onSubmit={handleSearchSubmit} className="flex gap-2">
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search name, role, department..."
              className="w-full rounded-full border border-white/15 bg-rapier-primary px-4 py-2 text-xs text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none sm:w-56"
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

          <button
            type="button"
            onClick={handleOpenCreate}
            className="cursor-pointer rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            + Add Team Mate
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-400/40 bg-red-500/15 px-4 py-3 text-sm text-red-200">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-white/10 bg-rapier-secondary p-10 text-center text-sm text-rapier-whitish">
          Loading team members...
        </div>
      ) : members.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-rapier-secondary p-10 text-center text-sm text-rapier-whitish">
          No team members found. Click <strong>+ Add Team Mate</strong> to create your first profile.
        </div>
      ) : (
        <div className="space-y-4">
          {members.map((member) => {
            const busy = actionBusyId === member.id;

            return (
              <article
                key={member.id}
                className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-rapier-secondary p-5 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex min-w-0 items-start gap-4">
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className="h-20 w-20 shrink-0 rounded-xl border border-white/15 object-cover object-top"
                  />
                  <div className="min-w-0">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase ${
                          member.isActive
                            ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                            : 'border-white/25 bg-white/10 text-rapier-whitish/70'
                        }`}
                      >
                        {member.isActive ? 'Active' : 'Hidden'}
                      </span>
                      {member.department && (
                        <span className="rounded-full border border-white/15 bg-rapier-primary px-2.5 py-0.5 text-[0.7rem] text-rapier-whitish">
                          {member.department}
                        </span>
                      )}
                      <span className="text-xs text-rapier-whitish/65">
                        Order: {member.displayOrder}
                      </span>
                    </div>
                    <h3 className="m-0 text-lg font-bold text-white">{member.name}</h3>
                    <p className="mt-0.5 mb-1.5 text-xs font-semibold text-rapier-warm-yellow">
                      {member.role}
                    </p>
                    <p className="m-0 line-clamp-2 text-xs text-rapier-whitish/80">
                      {member.bio}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleToggleActive(member)}
                    className="cursor-pointer rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/10 disabled:opacity-50"
                  >
                    {member.isActive ? 'Hide' : 'Show'}
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleOpenEdit(member)}
                    className="cursor-pointer rounded-full border border-white/25 px-4 py-1.5 text-xs font-semibold text-white hover:bg-white/10 disabled:opacity-50"
                  >
                    Edit
                  </button>
                  {confirmDeleteId === member.id ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleDelete(member.id)}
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
                      onClick={() => setConfirmDeleteId(member.id)}
                      className="cursor-pointer rounded-full border border-red-400/35 px-3.5 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-500/15 disabled:opacity-50"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="flex items-center justify-between text-xs text-rapier-whitish/80">
        <span>
          Total teammates: <strong className="text-white">{total}</strong>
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

      {modalOpen && (
        <TeamMemberModal
          member={editingMember}
          onClose={() => setModalOpen(false)}
          onSaved={() => {
            setModalOpen(false);
            void loadMembers();
          }}
          onAuthError={onAuthError}
        />
      )}
    </section>
  );
}
