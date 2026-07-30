"use client";

import { Flame, Clock } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ListCardSkeleton } from "@/components/dashboard/skeletons";
import { ErrorState } from "@/components/dashboard/error-state";
import { EmptyState } from "@/components/dashboard/empty-state";
import { useRealtimeAsyncData } from "@/hooks/use-dashboard-data";
import { fetchKitchenTickets } from "@/lib/mock-api";
import { KITCHEN_STAGE_STYLES } from "@/lib/constants";
import type { KitchenStage } from "@/types";
import { cn } from "@/lib/utils";

const STAGES: KitchenStage[] = ["pending", "cooking", "ready", "delayed"];

export function KitchenBoard() {
  const { data, isLoading, isError, refetch } = useRealtimeAsyncData(fetchKitchenTickets, ["orders"]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {STAGES.map((s) => (
          <ListCardSkeleton key={s} rows={2} />
        ))}
      </div>
    );
  }
  if (isError || !data) return <ErrorState onRetry={refetch} />;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {STAGES.map((stage) => {
        const tickets = data.filter((t) => t.stage === stage);
        const style = KITCHEN_STAGE_STYLES[stage];

        return (
          <Card key={stage}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="flex items-center gap-2 text-sm">
                <span className={cn("h-2 w-2 rounded-full", style.barClassName)} />
                {style.label}
              </CardTitle>
              <Badge variant="muted" className="text-[10px]">
                {tickets.length}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-3">
              {tickets.length === 0 ? (
                <EmptyState icon={Flame} title="No tickets" description="Nothing in this stage." />
              ) : (
                tickets.map((ticket) => (
                  <div key={ticket.id} className="rounded-lg border border-border p-3">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-sm font-medium">
                        {ticket.priority === "high" && (
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" title="High priority" />
                        )}
                        {ticket.dish}
                      </span>
                      <span className="text-xs text-muted-foreground">{ticket.table}</span>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-[11px] text-muted-foreground">
                      <span>{ticket.orderId} · {ticket.station}</span>
                      <span className={cn("flex items-center gap-1", style.textClassName)}>
                        <Clock className="h-3 w-3" />
                        {ticket.elapsedMinutes}/{ticket.targetMinutes}m
                      </span>
                    </div>
                    {ticket.specialInstructions && (
                      <p className="mt-1.5 truncate text-[11px] italic text-muted-foreground" title={ticket.specialInstructions}>
                        Note: {ticket.specialInstructions}
                      </p>
                    )}
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
