// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file ProductSkeletonGrid.tsx
 * @description Adaptive Skeleton grid for delayed async loading states without layout shift.
 * @created 2026-11-23
 * @modified 2026-11-23
 */

export function ProductSkeletonGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4" aria-busy="true">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="rounded-2xl bg-white dark:bg-[#17171a] border border-zinc-200 dark:border-white/10 p-4 animate-pulse"
        >
          <div className="flex justify-between">
            <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-white/10" />
            <div className="w-12 h-5 rounded-full bg-zinc-200 dark:bg-white/10" />
          </div>
          <div className="my-5 mx-auto w-32 h-36 rounded-xl bg-zinc-200 dark:bg-white/10" />
          <div className="h-4 w-3/4 rounded bg-zinc-200 dark:bg-white/10 mb-2" />
          <div className="h-4 w-1/3 rounded bg-zinc-200 dark:bg-white/10" />
        </div>
      ))}
    </div>
  );
}
