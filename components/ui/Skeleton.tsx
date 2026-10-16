function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-slate-200/80 dark:bg-slate-800/80",
        className
      )}
      {...props}
    />
  );
}

/**
 * Full page skeleton for Home Screen
 */
export function HomeSkeleton() {
  return (
    <div className="space-y-4 animate-fade-in">
      {/* Weather Card Skeleton */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-4 w-24 rounded-full" />
        </div>
        <div className="flex items-center gap-4">
          <Skeleton className="h-16 w-16 rounded-2xl" />
          <div className="space-y-2">
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-3 w-32" />
          </div>
        </div>
        <div className="flex gap-4 pt-2">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-3 w-20" />
        </div>
        <Skeleton className="h-12 w-full rounded-xl" />
      </div>

      {/* Quick Action Buttons Skeleton */}
      <div className="grid grid-cols-4 gap-2">
        <Skeleton className="h-20 rounded-2xl" />
        <Skeleton className="h-20 rounded-2xl" />
        <Skeleton className="h-20 rounded-2xl" />
        <Skeleton className="h-20 rounded-2xl" />
      </div>

      {/* Market Prices Ticker Skeleton */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-16" />
        </div>
        <div className="flex gap-3 overflow-hidden">
          <Skeleton className="h-24 w-44 shrink-0 rounded-2xl" />
          <Skeleton className="h-24 w-44 shrink-0 rounded-2xl" />
          <Skeleton className="h-24 w-44 shrink-0 rounded-2xl" />
        </div>
      </div>

      {/* My Farm Hub Skeleton */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="space-y-2">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-3 w-48" />
          </div>
          <Skeleton className="h-8 w-28 rounded-xl" />
        </div>
        <Skeleton className="h-20 w-full rounded-2xl" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <Skeleton className="h-16 rounded-xl" />
          <Skeleton className="h-16 rounded-xl" />
          <Skeleton className="h-16 rounded-xl" />
          <Skeleton className="h-16 rounded-xl" />
        </div>
      </div>

      {/* Available Harvests Skeleton */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-16" />
        </div>
        <Skeleton className="h-20 w-full rounded-2xl" />
        <Skeleton className="h-20 w-full rounded-2xl" />
      </div>
    </div>
  );
}

/**
 * Responsive Full Page Skeleton for Marketplace
 */
export function MarketplaceSkeleton() {
  return (
    <div className="space-y-5 animate-fade-in max-w-7xl mx-auto px-4 sm:px-6 py-4">
      {/* Search Bar Skeleton */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-3 sm:p-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <Skeleton className="h-11 flex-1 rounded-2xl" />
          <Skeleton className="h-11 w-32 rounded-2xl" />
        </div>
      </div>

      {/* Ticker Carousel Skeleton */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-4 space-y-3 shadow-2xs">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-3 w-20" />
        </div>
        <div className="flex items-center gap-3 overflow-hidden">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="min-w-[195px] sm:min-w-[215px] p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800 space-y-2">
              <div className="flex justify-between items-center">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-3 w-12 rounded-md" />
              </div>
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-3 w-16" />
            </div>
          ))}
        </div>
      </div>

      {/* Category Pills Skeleton */}
      <div className="flex items-center gap-2 overflow-hidden py-1">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Skeleton key={i} className="h-8 w-24 shrink-0 rounded-full" />
        ))}
      </div>

      {/* 2-by-2 Grid Product Cards Skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div
            key={i}
            className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl border border-slate-200/80 dark:border-slate-800 p-2.5 sm:p-3 space-y-2.5 shadow-2xs flex flex-col"
          >
            <Skeleton className="aspect-[4/3] w-full rounded-xl sm:rounded-2xl" />
            <div className="space-y-1.5 flex-1">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-3 w-20" />
            </div>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
              <Skeleton className="h-5 w-20" />
              <Skeleton className="h-7 w-7 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Skeleton for AI Crop Disease Scanner
 */
export function ScanSkeleton() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-3 space-y-5 animate-fade-in">
      {/* Header Skeleton */}
      <div className="space-y-2">
        <Skeleton className="h-6 w-52 rounded-xl" />
        <Skeleton className="h-3 w-80 max-w-full rounded-md" />
      </div>

      {/* Target crop selector skeleton */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-4 space-y-3 shadow-2xs">
        <Skeleton className="h-4 w-36" />
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-14 rounded-2xl" />
          ))}
        </div>
      </div>

      {/* 3 Photo slots skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-4 flex flex-col items-center justify-center space-y-2.5 min-h-[160px] shadow-2xs">
            <Skeleton className="w-12 h-12 rounded-2xl" />
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-2.5 w-32" />
          </div>
        ))}
      </div>

      {/* CTA action button skeleton */}
      <Skeleton className="h-14 w-full rounded-2xl" />
    </div>
  );
}

/**
 * Skeleton for Full-Screen AI Agronomist Chat (Claude/ChatGPT Style)
 */
export function AssistantChatSkeleton() {
  return (
    <div className="h-[100dvh] flex flex-col bg-[#fafaf8] dark:bg-slate-950 overflow-hidden animate-fade-in">
      {/* Universal Top Nav Skeleton */}
      <div className="shrink-0 h-14 bg-white/80 dark:bg-slate-900/80 border-b border-slate-200/80 dark:border-slate-800 px-4 flex items-center justify-between">
        <Skeleton className="h-6 w-28 rounded-lg" />
        <div className="flex gap-2">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-8 w-8 rounded-full" />
        </div>
      </div>

      {/* Messages Scroll Area Skeleton */}
      <div className="flex-1 p-4 sm:p-6 space-y-4 max-w-3xl mx-auto w-full">
        {/* Assistant Welcome */}
        <div className="flex items-start gap-2.5">
          <Skeleton className="w-8 h-8 rounded-full shrink-0" />
          <div className="space-y-2 max-w-[80%]">
            <Skeleton className="h-16 w-72 sm:w-96 rounded-2xl rounded-bl-xs" />
          </div>
        </div>

        {/* User Query */}
        <div className="flex justify-end">
          <Skeleton className="h-12 w-60 rounded-2xl rounded-br-xs" />
        </div>

        {/* Assistant Follow-up */}
        <div className="flex items-start gap-2.5">
          <Skeleton className="w-8 h-8 rounded-full shrink-0" />
          <div className="space-y-2 max-w-[80%]">
            <Skeleton className="h-24 w-80 sm:w-[420px] rounded-2xl rounded-bl-xs" />
          </div>
        </div>
      </div>

      {/* Suggestion Pills Skeleton */}
      <div className="shrink-0 px-3 sm:px-4 py-2 flex gap-2 border-t border-slate-200/60 dark:border-slate-800/60">
        <Skeleton className="h-7 w-32 rounded-full shrink-0" />
        <Skeleton className="h-7 w-40 rounded-full shrink-0" />
        <Skeleton className="h-7 w-28 rounded-full shrink-0" />
      </div>

      {/* Input Bar Skeleton */}
      <div className="shrink-0 px-3 sm:px-4 pt-2.5 pb-24 sm:pb-4 border-t border-slate-200/80 dark:border-slate-800 flex gap-2">
        <Skeleton className="h-12 flex-1 rounded-2xl" />
        <Skeleton className="h-12 w-12 rounded-2xl" />
      </div>
    </div>
  );
}

/**
 * Skeleton for Profile & Account Screen
 */
export function ProfileSkeleton() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-3 space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="space-y-2">
        <Skeleton className="h-6 w-44 rounded-xl" />
        <Skeleton className="h-3 w-72 rounded-md" />
      </div>

      {/* Main User Card Skeleton */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 space-y-4 shadow-2xs">
        <div className="flex items-center gap-4">
          <Skeleton className="w-16 h-16 rounded-full shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <Skeleton className="h-5 w-36" />
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>
            <Skeleton className="h-3 w-28" />
          </div>
        </div>
      </div>

      {/* Farm Stats / Details Grid Skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <Skeleton className="h-24 rounded-2xl" />
        <Skeleton className="h-24 rounded-2xl" />
        <Skeleton className="h-24 rounded-2xl" />
      </div>

      {/* Settings list skeleton */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-4 space-y-3 shadow-2xs">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center justify-between p-2.5">
            <div className="flex items-center gap-3">
              <Skeleton className="w-8 h-8 rounded-xl" />
              <Skeleton className="h-4 w-32" />
            </div>
            <Skeleton className="h-4 w-4" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Skeleton for Produce Details Page (/marketplace/[id])
 */
export function ProduceDetailSkeleton() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-32 space-y-6 animate-fade-in">
      {/* Back button and breadcrumb */}
      <div className="flex items-center justify-between py-2">
        <Skeleton className="w-10 h-10 rounded-2xl" />
        <Skeleton className="h-4 w-32" />
        <Skeleton className="w-10 h-10 rounded-2xl" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {/* Left Column: Image & thumbnail strip */}
        <div className="lg:col-span-7 space-y-4">
          <Skeleton className="w-full aspect-[4/3] rounded-3xl" />
          <div className="flex gap-3">
            <Skeleton className="h-16 w-16 rounded-2xl" />
            <Skeleton className="h-16 w-16 rounded-2xl" />
            <Skeleton className="h-16 w-16 rounded-2xl" />
          </div>
        </div>

        {/* Right Column: Listing specs and farmer card */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-4 shadow-2xs">
            <div className="space-y-2">
              <Skeleton className="h-6 w-3/4 rounded-xl" />
              <Skeleton className="h-4 w-1/2 rounded-lg" />
            </div>
            <Skeleton className="h-10 w-44 rounded-xl" />
            <div className="grid grid-cols-2 gap-3 pt-2">
              <Skeleton className="h-16 rounded-2xl" />
              <Skeleton className="h-16 rounded-2xl" />
            </div>
            <Skeleton className="h-20 w-full rounded-2xl" />
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-3 shadow-2xs">
            <div className="flex items-center gap-3">
              <Skeleton className="w-12 h-12 rounded-full" />
              <div className="space-y-1.5 flex-1">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <Skeleton className="h-11 rounded-2xl" />
              <Skeleton className="h-11 rounded-2xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Skeleton for My Listings Dashboard (/marketplace/my-listings)
 */
export function MyListingsSkeleton() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-32 space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1.5">
          <Skeleton className="h-6 w-44 rounded-xl" />
          <Skeleton className="h-3 w-64 rounded-md" />
        </div>
        <Skeleton className="h-11 w-32 rounded-2xl" />
      </div>

      {/* 4 Dashboard Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-2 shadow-2xs">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-7 w-16" />
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        <Skeleton className="h-9 w-20 rounded-xl" />
        <Skeleton className="h-9 w-24 rounded-xl" />
        <Skeleton className="h-9 w-20 rounded-xl" />
      </div>

      {/* Listing Cards */}
      <div className="space-y-3.5">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between shadow-2xs">
            <div className="flex items-center gap-3.5 flex-1">
              <Skeleton className="w-20 h-20 rounded-2xl shrink-0" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-3 w-48" />
                <Skeleton className="h-3 w-28" />
              </div>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <Skeleton className="h-10 w-24 rounded-xl" />
              <Skeleton className="h-10 w-28 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
