"use client";

import { UtensilsCrossed } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ListCardSkeleton } from "@/components/dashboard/skeletons";
import { ErrorState } from "@/components/dashboard/error-state";
import { EmptyState } from "@/components/dashboard/empty-state";
import { useRealtimeAsyncData } from "@/hooks/use-dashboard-data";
import { fetchPopularDishes } from "@/lib/mock-api";
import { formatCurrency } from "@/lib/utils";

export function MenuGrid() {
  const { data, isLoading, isError, refetch } = useRealtimeAsyncData(fetchPopularDishes, ["menu_items", "orders"]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <ListCardSkeleton key={i} rows={1} />
        ))}
      </div>
    );
  }
  if (isError || !data) return <ErrorState onRetry={refetch} />;
  if (data.length === 0) {
    return <EmptyState icon={UtensilsCrossed} title="No menu items" description="Add dishes to get started." />;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((dish) => (
        <Card key={dish.id} className="hover:shadow-card-hover transition-shadow">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-muted text-2xl">
              {dish.image}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{dish.name}</p>
              <Badge variant="outline" className="mt-1 text-[10px]">
                {dish.category}
              </Badge>
              <p className="mt-1.5 text-sm font-medium text-primary-700 dark:text-primary-400">
                {formatCurrency(Math.round(dish.revenue / dish.unitsSold))}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
