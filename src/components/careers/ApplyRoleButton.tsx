'use client';

import React, { useState } from 'react';
import JobApplyModal from '@/components/careers/JobApplyModal';
import type { JobPostingItem } from '@/lib/types';

export interface ApplyRoleButtonProps {
  job: Pick<JobPostingItem, 'id' | 'title' | 'department' | 'location'>;
  label?: string;
  className?: string;
}

/** Client trigger button that opens the JobApplyModal popup for a career role. */
export default function ApplyRoleButton({
  job,
  label = 'Apply for this role',
  className = 'inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-6 py-3 text-[1rem] font-semibold text-white transition-opacity hover:opacity-90',
}: ApplyRoleButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {label}
      </button>
      <JobApplyModal job={job} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
