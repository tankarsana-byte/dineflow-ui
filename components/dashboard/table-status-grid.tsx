"use client";

import { motion } from "framer-motion";
import { Users } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { TableGridSkeleton } from "@/components/dashboard/skeletons";
import { ErrorState } from "@/components/dashboard/error-state";
import { useRealtimeAsyncData } from "@/hooks/use-dashboard-data";
import { fetchTables } from "@/lib/mock-api";
import { TABLE_STATUS_STYLES } from "@/lib/constants";
import type { TableStatus } from "@/types";
import { cn } from "@/lib/utils";

interface TableStatusGridProps {
  limit?: number;
}

export function TableStatusGrid({ limit }: TableStatusGridProps) {
  const { data, isLoading, isError, refetch } = useRealtimeAsyncData(fetchTables, ["orders"]);

  if (isLoading) return <TableGridSkeleton cells={limit ?? 24} />;
  if (isError || !data) return <ErrorState onRetry={refetch} />;

  const tables = limit ? data.slice(0, limit) : data;
  const counts = data.reduce<Record<TableStatus, number>>(
    (acc, t) => {
      acc[t.status] += 1;
      return acc;
    },
    { available: 0, occupied: 0, reserved: 0, cleaning: 0 }
  );

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle>Table Status</CardTitle>
          <CardDescription>Live floor view · {data.length} tables total</CardDescription>
        </div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(counts) as TableStatus[]).map((status) => (
            <span key={status} className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span
                className={cn(
                  "h-2.5 w-2.5 rounded-full border",
                  TABLE_STATUS_STYLES[status].className
                )}
              />
              {TABLE_STATUS_STYLES[status].label} ({counts[status]})
            </span>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-9">
          {tables.map((table, i) => {
            const style = TABLE_STATUS_STYLES[table.status];
            return (
              <Tooltip key={table.id}>
                <TooltipTrigger asChild>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2, delay: i * 0.01 }}
                    whileHover={{ scale: 1.06 }}
                    className={cn(
                      "flex aspect-square cursor-default flex-col items-center justify-center gap-1 rounded-xl border-2 text-xs font-semibold transition-colors",
                      style.className
                    )}
                  >
                    <span>{table.label}</span>
                    <span className="flex items-center gap-0.5 text-[10px] font-normal opacity-80">
                      <Users className="h-2.5 w-2.5" />
                      {table.seats}
                    </span>
                  </motion.div>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="font-medium">
                    {table.label} · {style.label}
                  </p>
                  <p className="text-[11px] opacity-80">{table.section}</p>
                  {table.occupiedSince && (
                    <p className="text-[11px] opacity-80">Since {table.occupiedSince} · {table.server}</p>
                  )}
                  {table.reservedFor && (
                    <p className="text-[11px] opacity-80">Reserved for {table.reservedFor}</p>
                  )}
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
