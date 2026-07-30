"use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ListCardSkeleton } from "@/components/dashboard/skeletons";
import { ErrorState } from "@/components/dashboard/error-state";
import { EmptyState } from "@/components/dashboard/empty-state";
import { useRealtimeAsyncData } from "@/hooks/use-dashboard-data";
import { fetchPopularDishes } from "@/lib/mock-api";
import { formatCurrency } from "@/lib/utils";
import type { Trend } from "@/types";

const TREND_ICON: Record<Trend, typeof TrendingUp> = {
  up: TrendingUp,
  down: TrendingDown,
  neutral: Minus,
};

const TREND_CLASS: Record<Trend, string> = {
  up: "text-primary-600",
  down: "text-red-500",
  neutral: "text-muted-foreground",
};

export function PopularDishes() {
  const { data, isLoading, isError, refetch } = useRealtimeAsyncData(fetchPopularDishes, ["orders"]);

  if (isLoading) return <ListCardSkeleton rows={5} />;
  if (isError || !data) return <ErrorState onRetry={refetch} />;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Popular Dishes</CardTitle>
        <CardDescription>Top sellers by units sold today</CardDescription>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <EmptyState title="No dish data yet" description="Sales will appear here once orders come in." />
        ) : (
          <ul className="space-y-4">
            {data.map((dish) => {
              const TrendIcon = TREND_ICON[dish.trend];
              return (
                <li key={dish.id} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-lg">
                    {dish.image}
                  </div>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-medium">{dish.name}</p>
                      <span className="shrink-0 text-xs font-semibold text-foreground">
                        {formatCurrency(dish.revenue)}
                      </span>
                    </div>
                    <Progress value={dish.percentOfTop} className="h-1.5" />
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                      <span>
                        {dish.category} · {dish.unitsSold} sold
                      </span>
                      <TrendIcon className={`h-3 w-3 ${TREND_CLASS[dish.trend]}`} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
