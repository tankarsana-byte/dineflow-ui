"use client";

import { PackageX } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ListCardSkeleton } from "@/components/dashboard/skeletons";
import { ErrorState } from "@/components/dashboard/error-state";
import { EmptyState } from "@/components/dashboard/empty-state";
import { useRealtimeAsyncData } from "@/hooks/use-dashboard-data";
import { fetchInventoryAlerts } from "@/lib/mock-api";
import { STOCK_LEVEL_STYLES } from "@/lib/constants";

export function InventoryAlerts() {
  const { data, isLoading, isError, refetch } = useRealtimeAsyncData(fetchInventoryAlerts, ["inventory"]);

  if (isLoading) return <ListCardSkeleton rows={4} />;
  if (isError || !data) return <ErrorState onRetry={refetch} />;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Inventory Alerts</CardTitle>
        <CardDescription>Items running low or critical</CardDescription>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <EmptyState
            icon={PackageX}
            title="All stocked up"
            description="No low or critical inventory items right now."
          />
        ) : (
          <ul className="space-y-3">
            {data.map((item) => {
              const style = STOCK_LEVEL_STYLES[item.level];
              const percent = Math.round((item.remaining / item.capacity) * 100);
              return (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-border p-3"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-medium">{item.name}</p>
                      <Badge variant="outline" className="shrink-0 text-[10px]">
                        {item.category}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {item.remaining} {item.unit} left · {percent}% of capacity
                    </p>
                  </div>
                  <Badge className={`${style.className} shrink-0 border-0`}>{style.label}</Badge>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
