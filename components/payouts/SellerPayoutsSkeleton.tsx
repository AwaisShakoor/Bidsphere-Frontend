export function SellerPayoutsSkeleton() {
  return (
    <div
      className="flex flex-col gap-2"
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading payouts"
    >
      <section className="relative overflow-hidden rounded-2xl bg-primary/6 ring-1 ring-primary/10">
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 w-1 bg-primary"
        />
        <div className="relative grid gap-3 px-4 py-3 sm:px-5 sm:py-3.5 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="min-w-0 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <div className="h-5 w-14 animate-pulse rounded-full bg-muted" />
              <div className="h-5 w-24 animate-pulse rounded-full bg-muted" />
            </div>
            <div className="space-y-2">
              <div className="h-8 w-64 max-w-full animate-pulse rounded bg-muted" />
              <div className="h-4 w-full max-w-xl animate-pulse rounded bg-muted" />
            </div>

            <div className="space-y-2">
              <div className="grid max-w-md grid-cols-2 gap-2">
                {Array.from({ length: 2 }).map((_, index) => (
                  <div
                    key={index}
                    className="rounded-xl bg-card/90 px-3 py-2.5 ring-1 ring-border"
                  >
                    <div className="h-3 w-16 animate-pulse rounded bg-muted" />
                    <div className="mt-2 h-7 w-20 animate-pulse rounded bg-muted" />
                    <div className="mt-1.5 h-3 w-24 animate-pulse rounded bg-muted" />
                  </div>
                ))}
              </div>

              <div className="max-w-md space-y-2 rounded-xl bg-card/90 p-3 ring-1 ring-border">
                <div className="flex items-center justify-between gap-2">
                  <div className="h-3 w-28 animate-pulse rounded bg-muted" />
                  <div className="h-3 w-24 animate-pulse rounded bg-muted" />
                </div>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <div className="h-10 w-full animate-pulse rounded-lg bg-muted" />
                  <div className="h-10 w-full animate-pulse rounded-lg bg-muted sm:w-40" />
                </div>
                <div className="h-3 w-56 max-w-full animate-pulse rounded bg-muted" />
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-card/90 p-3 ring-1 ring-border sm:p-3.5">
            <div className="h-3 w-24 animate-pulse rounded bg-muted" />
            <div className="mt-2 space-y-2">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="flex gap-2.5">
                  <div className="size-8 shrink-0 animate-pulse rounded-lg bg-muted" />
                  <div className="min-w-0 flex-1 space-y-1.5 pt-0.5">
                    <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
                    <div className="h-3 w-full animate-pulse rounded bg-muted" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="rounded-2xl bg-card px-4 py-4 ring-1 ring-border sm:px-5">
        <div className="h-5 w-48 animate-pulse rounded bg-muted" />
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="rounded-xl bg-muted/50 px-3 py-2.5">
              <div className="h-3 w-20 animate-pulse rounded bg-muted" />
              <div className="mt-1.5 h-6 w-16 animate-pulse rounded bg-muted" />
              <div className="mt-1.5 h-3 w-28 animate-pulse rounded bg-muted" />
            </div>
          ))}
        </div>
      </div>

      <section className="space-y-2">
        <div className="h-4 w-40 animate-pulse rounded bg-muted" />
        <div className="grid gap-2 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="flex items-start gap-3 rounded-xl bg-card px-3.5 py-3 ring-1 ring-border"
            >
              <div className="size-9 shrink-0 animate-pulse rounded-lg bg-muted" />
              <div className="min-w-0 flex-1">
                <div className="h-4 w-28 animate-pulse rounded bg-muted" />
                <div className="mt-1.5 h-3 w-full animate-pulse rounded bg-muted" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
