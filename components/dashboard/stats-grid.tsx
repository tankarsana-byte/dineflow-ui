"use client";

import { StatCard } from "@/components/dashboard/stat-card";
import { StatsGridSkeleton } from "@/components/dashboard/skeletons";
import { ErrorState } from "@/components/dashboard/error-state";
import { useRealtimeAsyncData } from "@/hooks/use-dashboard-data";
import { fetchStats } from "@/lib/mock-api";

export function StatsGrid() {
  const { data, isLoading, isError, refetch } = useRealtimeAsyncData(fetchStats, ["orders", "queue"]);

  if (isLoading) return <StatsGridSkeleton />;
  if (isError || !data) return <ErrorState onRetry={refetch} />;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {data.map((stat, i) => (
        <StatCard key={stat.id} stat={stat} index={i} />
      ))}
    </div>
  );
}
