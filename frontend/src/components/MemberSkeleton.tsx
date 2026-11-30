/**
 * Layout-preserving loading skeleton cards shown while fetching team members.
 */
export function MemberSkeletonGrid() {
  return (
    <div
      aria-busy="true"
      aria-label="Đang tải danh sách thành viên"
      className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4"
    >
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          data-testid="member-skeleton"
          className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
        >
          <div className="flex items-start gap-4">
            <div className="h-16 w-16 shrink-0 animate-pulse rounded-2xl bg-slate-200" />
            <div className="flex-1 space-y-2 pt-1">
              <div className="h-5 w-12 animate-pulse rounded bg-slate-200" />
              <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
          <div className="mt-5 space-y-2">
            <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100" />
          </div>
          <div className="mt-5 flex gap-2">
            <div className="h-6 w-20 animate-pulse rounded-full bg-slate-100" />
            <div className="h-6 w-24 animate-pulse rounded-full bg-slate-100" />
          </div>
          <div className="mt-6 h-10 w-full animate-pulse rounded-xl bg-slate-200" />
        </div>
      ))}
    </div>
  );
}

