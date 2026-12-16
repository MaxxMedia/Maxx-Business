export default function Loading() {
  return (
    <main className="min-h-[60vh] bg-maxx-primary pt-32 pb-20 text-white">
      <div className="site-container flex flex-col items-center justify-center gap-4 text-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-maxx-warm-yellow" />
        <p className="text-maxx-whitish">Loading...</p>
      </div>
    </main>
  );
}
