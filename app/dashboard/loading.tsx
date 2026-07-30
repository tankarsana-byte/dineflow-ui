import { StatsGridSkeleton, ChartCardSkeleton, ListCardSkeleton } from "@/components/dashboard/skeletons";

export default function DashboardLoading() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="h-7 w-64 skeleton-shimmer rounded-lg bg-muted" />
        <div className="h-4 w-96 skeleton-shimmer rounded-lg bg-muted" />
      </div>
      <StatsGridSkeleton />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ChartCardSkeleton />
        </div>
        <ListCardSkeleton />
      </div>
    </div>
  );
}
