type LoadingSkeletonProps = {
  count?: number;
};

export default function LoadingSkeleton({ count = 6 }: LoadingSkeletonProps) {
  return (
    <section>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: count }).map((_, index) => (
          <article
            key={`skeleton-${index}`}
            className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            aria-hidden="true"
          >
            <div className="aspect-video w-full animate-pulse bg-slate-200" />
            <div className="space-y-3 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="h-6 w-20 animate-pulse rounded-full bg-slate-200" />
                <div className="h-5 w-16 animate-pulse rounded bg-slate-200" />
              </div>
              <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200" />
              <div className="space-y-2">
                <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
                <div className="h-4 w-5/6 animate-pulse rounded bg-slate-200" />
                <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200" />
              </div>
              <div className="h-10 w-full animate-pulse rounded-lg bg-slate-200" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
