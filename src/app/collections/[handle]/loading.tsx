export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading watches</span>
      <div className="bg-mist pb-16 pt-[calc(var(--header-h)+2.5rem)]">
        <div className="shell">
          <div className="h-3 w-40 rounded bg-navy/10" />
          <div className="mt-10 h-20 w-2/3 max-w-xl rounded bg-navy/10" />
        </div>
      </div>
      <div className="shell mt-10 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-10 md:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i}>
            <div className="aspect-[4/5] animate-pulse rounded-[0.35rem] bg-sand" />
            <div className="mt-4 h-3 w-1/2 rounded bg-navy/10" />
            <div className="mt-2 h-4 w-3/4 rounded bg-navy/10" />
          </div>
        ))}
      </div>
    </div>
  );
}
