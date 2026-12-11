'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  createTeamMember,
  updateTeamMember,
  uploadTeamMemberImage,
  type AdminTeamMember,
} from '@/lib/admin-api';

export interface TeamMemberModalProps {
  member: AdminTeamMember | null;
  onClose: () => void;
  onSaved: (saved: AdminTeamMember) => void;
  onAuthError: () => void;
}

const INPUT_CLASS =
  'w-full rounded-xl border border-white/15 bg-rapier-primary px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-rapier-purple focus:outline-none';

function isUnauthenticatedError(err: unknown): boolean {
  return (
    typeof err === 'object' &&
    err !== null &&
    'isUnauthenticated' in err &&
    Boolean((err as { isUnauthenticated: boolean }).isUnauthenticated)
  );
}

/** Modal form for adding or editing a team member with Cloudinary portrait upload. */
export default function TeamMemberModal({
  member,
  onClose,
  onSaved,
  onAuthError,
}: TeamMemberModalProps) {
  const isEditing = Boolean(member);
  const [mounted, setMounted] = useState(false);

  const [name, setName] = useState(member?.name ?? '');
  const [role, setRole] = useState(member?.role ?? '');
  const [department, setDepartment] = useState(member?.department ?? '');
  const [bio, setBio] = useState(member?.bio ?? '');
  const [highlightsText, setHighlightsText] = useState(
    (member?.highlights ?? []).join('\n')
  );
  const [phone, setPhone] = useState(member?.phone ?? '');
  const [email, setEmail] = useState(member?.email ?? '');
  const [linkedinUrl, setLinkedinUrl] = useState(member?.linkedinUrl ?? '');
  const [instagramUrl, setInstagramUrl] = useState(member?.instagramUrl ?? '');
  const [imageUrl, setImageUrl] = useState(member?.imageUrl ?? '');
  const [imagePublicId, setImagePublicId] = useState(member?.imagePublicId ?? '');
  const [displayOrder, setDisplayOrder] = useState(String(member?.displayOrder ?? 0));
  const [isActive, setIsActive] = useState(member?.isActive ?? true);

  const [uploadingImage, setUploadingImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !saving && !uploadingImage) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, saving, uploadingImage]);

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setError('Portrait image size must be 10 MB or smaller.');
      return;
    }

    setError(null);
    setUploadingImage(true);
    try {
      const uploaded = await uploadTeamMemberImage(file);
      setImageUrl(uploaded.url);
      setImagePublicId(uploaded.publicId);
    } catch (err) {
      if (isUnauthenticatedError(err)) {
        onAuthError();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to upload teammate image.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Teammate name must be at least 2 characters.');
      return;
    }
    if (role.trim().length < 2) {
      setError('Role / title must be at least 2 characters.');
      return;
    }
    if (bio.trim().length < 5) {
      setError('Description / bio must be at least 5 characters.');
      return;
    }
    if (!imageUrl.trim()) {
      setError('Please upload a teammate photo or enter an image URL.');
      return;
    }

    const highlights = highlightsText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    const parsedOrder = Number.parseInt(displayOrder, 10);
    const orderNum = Number.isNaN(parsedOrder) || parsedOrder < 0 ? 0 : parsedOrder;

    setSaving(true);
    try {
      const saved =
        isEditing && member
          ? await updateTeamMember(member.id, {
              name,
              role,
              department: department.trim() || null,
              bio,
              highlights,
              phone: phone.trim() || null,
              email: email.trim() || null,
              linkedinUrl: linkedinUrl.trim() || null,
              instagramUrl: instagramUrl.trim() || null,
              imageUrl,
              imagePublicId: imagePublicId.trim() || null,
              displayOrder: orderNum,
              isActive,
            })
          : await createTeamMember({
              name,
              role,
              department: department.trim() || undefined,
              bio,
              highlights,
              phone: phone.trim() || undefined,
              email: email.trim() || undefined,
              linkedinUrl: linkedinUrl.trim() || undefined,
              instagramUrl: instagramUrl.trim() || undefined,
              imageUrl,
              imagePublicId: imagePublicId.trim() || undefined,
              displayOrder: orderNum,
              isActive,
            });
      onSaved(saved);
    } catch (err) {
      if (isUnauthenticatedError(err)) {
        onAuthError();
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to save team member.');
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
      aria-labelledby="team-editor-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !saving && !uploadingImage) onClose();
      }}
    >
      <div className="my-4 w-full max-w-3xl rounded-2xl border border-white/15 bg-rapier-secondary p-6 text-white shadow-2xl md:p-8">
        <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h2 id="team-editor-title" className="m-0 text-2xl font-bold text-white">
              {isEditing ? 'Edit Team Mate' : 'Add Team Mate'}
            </h2>
            <p className="mt-1 mb-0 text-xs text-rapier-whitish/70">
              Displayed on /team with portrait left and details card right.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving || uploadingImage}
            className="cursor-pointer rounded-full border border-white/20 px-4 py-1.5 text-sm font-medium text-white hover:bg-white/10 disabled:opacity-50"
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
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sarah Jenkins"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Role / Designation *
              </label>
              <input
                type="text"
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Managing Director"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Department
              </label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="e.g. Leadership, Project Delivery"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Display Order
              </label>
              <input
                type="number"
                min={0}
                value={displayOrder}
                onChange={(e) => setDisplayOrder(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            <div className="md:col-span-2">
              <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-white">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="h-4 w-4 accent-rapier-warm-yellow"
                />
                <span>Active (visible on public /team page)</span>
              </label>
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Teammate Portrait Image *
              </label>
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => {
                    setImageUrl(e.target.value);
                    setImagePublicId('');
                  }}
                  placeholder="https://res.cloudinary.com/..."
                  className={INPUT_CLASS}
                />
                <label
                  className={`inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 ${
                    uploadingImage ? 'pointer-events-none opacity-60' : ''
                  }`}
                >
                  <input
                    type="file"
                    accept="image/*,.jpg,.jpeg,.png,.webp,.gif,.avif,.svg"
                    onChange={handleImageFileChange}
                    disabled={uploadingImage || saving}
                    className="sr-only"
                  />
                  {uploadingImage ? 'Uploading...' : 'Upload Photo'}
                </label>
              </div>

              {imageUrl.trim() && (
                <div className="mt-3 flex items-center gap-4 rounded-xl border border-white/10 bg-rapier-primary/60 p-3">
                  <img
                    src={imageUrl.trim()}
                    alt={name || 'Teammate preview'}
                    className="h-20 w-20 rounded-xl object-cover object-top"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="m-0 truncate text-xs text-rapier-whitish">
                      {imageUrl.trim()}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setImageUrl('');
                      setImagePublicId('');
                    }}
                    className="cursor-pointer rounded-full border border-white/20 px-3 py-1 text-xs text-rapier-whitish hover:border-white/50 hover:text-white"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Description / Bio *
              </label>
              <textarea
                rows={4}
                required
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Write a compelling bio and background about this team mate..."
                className={INPUT_CLASS}
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Key Focus / Highlights (one per line)
              </label>
              <textarea
                rows={3}
                value={highlightsText}
                onChange={(e) => setHighlightsText(e.target.value)}
                placeholder={'Global Exhibitions\nClient Strategy\nLive Event Production'}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Mobile Number (optional)
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Email (optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="teammate@maxxmedia.in"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                LinkedIn URL (optional)
              </label>
              <input
                type="url"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                placeholder="https://www.linkedin.com/in/..."
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-rapier-whitish">
                Instagram URL (optional)
              </label>
              <input
                type="url"
                value={instagramUrl}
                onChange={(e) => setInstagramUrl(e.target.value)}
                placeholder="https://www.instagram.com/..."
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={onClose}
              disabled={saving || uploadingImage}
              className="cursor-pointer rounded-full border border-white/25 px-6 py-2.5 text-sm font-semibold text-white hover:bg-white/10 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || uploadingImage}
              className="cursor-pointer rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-7 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? 'Saving...' : isEditing ? 'Save Changes' : 'Add Team Mate'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
