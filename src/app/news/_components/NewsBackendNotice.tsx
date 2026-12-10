import Link from 'next/link';

export default function NewsBackendNotice({
  title = 'News temporarily unavailable',
  message = 'We are currently unable to connect to our content service. Please check back in a moment.',
}: {
  title?: string;
  message?: string;
}) {
  return (
    <section className="bg-rapier-primary py-20 text-white">
      <div className="site-container">
        <div className="mx-auto max-w-2xl rounded-2xl border border-white/15 bg-rapier-secondary px-8 py-12 text-center shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
          <div className="mx-auto mb-5 h-1 w-20 rounded-[2px] bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)]" />
          <h2 className="mb-3 text-[clamp(1.6rem,3vw,2.3rem)] font-semibold text-white">
            {title}
          </h2>
          <p className="mb-8 text-[1.05rem] text-rapier-whitish">{message}</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/news"
              className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(105deg,#cc208e_17.27%,#6713d2_84.72%)] px-7 py-2.5 text-[1rem] font-medium text-white no-underline transition-opacity hover:opacity-90"
            >
              Back to news
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-2.5 text-[1rem] font-medium text-white no-underline transition-colors hover:border-white hover:bg-white/10"
            >
              Return home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
