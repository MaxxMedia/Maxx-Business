'use client';

import Link from 'next/link';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-[60vh] bg-rapier-primary pt-32 pb-20 text-white">
      <div className="site-container flex flex-col items-center justify-center gap-6 text-center">
        <h1 className="heading-1 font-bold text-white">Something went wrong</h1>
        <p className="max-w-xl text-rapier-whitish">
          An unexpected error occurred while loading this page.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={reset}
            className="cursor-pointer rounded-full border border-white/30 bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-6 py-3 text-white transition-opacity hover:opacity-90"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-full border border-white px-6 py-3 text-white no-underline transition-colors hover:bg-white hover:text-black"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
