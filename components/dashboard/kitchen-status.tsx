"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ListCardSkeleton } from "@/components/dashboard/skeletons";
import { ErrorState } from "@/components/dashboard/error-state";
import { useRealtimeAsyncData } from "@/hooks/use-dashboard-data";
import { fetchKitchenStatus } from "@/lib/mock-api";

export function KitchenStatus() {
  const { data, isLoading, isError, refetch } = useRealtimeAsyncData(fetchKitchenStatus, ["orders"]);

  if (isLoading) return <ListCardSkeleton rows={4} />;
  if (isError || !data) return <ErrorState onRetry={refetch} />;

  const totalTickets = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Kitchen Status</CardTitle>
        <CardDescription>{totalTickets} active tickets right now</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {data.map((item) => (
          <div key={item.stage} className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 font-medium">
                <span className={`h-2 w-2 rounded-full ${item.color}`} />
                {item.label}
              </span>
              <span className="text-muted-foreground">{item.count} tickets</span>
            </div>
            <Progress value={item.percent} indicatorClassName={item.color} className="h-2" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
