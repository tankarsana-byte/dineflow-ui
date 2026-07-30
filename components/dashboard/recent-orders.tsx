"use client";

import { ClipboardList } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { TableCardSkeleton } from "@/components/dashboard/skeletons";
import { ErrorState } from "@/components/dashboard/error-state";
import { EmptyState } from "@/components/dashboard/empty-state";
import { useRealtimeAsyncData } from "@/hooks/use-dashboard-data";
import { fetchRecentOrders } from "@/lib/mock-api";
import { ORDER_STATUS_STYLES } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";

export function RecentOrders() {
  const { data, isLoading, isError, refetch } = useRealtimeAsyncData(fetchRecentOrders, ["orders"]);

  if (isLoading) return <TableCardSkeleton rows={6} />;
  if (isError || !data) return <ErrorState onRetry={refetch} />;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Orders</CardTitle>
        <CardDescription>Live feed of the latest orders across the floor</CardDescription>
      </CardHeader>
      <CardContent className="p-0 sm:p-0">
        {data.length === 0 ? (
          <div className="p-6">
            <EmptyState icon={ClipboardList} title="No orders yet" description="New orders will show up here." />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Table</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">ETA</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((order) => {
                const style = ORDER_STATUS_STYLES[order.status];
                return (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{order.table}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {order.items.map((i) => i.name).join(", ")}
                      <span className="ml-1 text-xs">({order.itemCount})</span>
                    </TableCell>
                    <TableCell>{formatCurrency(order.total)}</TableCell>
                    <TableCell>
                      <Badge className={`${style.className} border-0`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                        {style.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {order.status === "delayed" ? (
                        <span className="font-medium text-red-600 dark:text-red-400">
                          +{Math.abs(order.etaMinutes)} min
                        </span>
                      ) : order.etaMinutes > 0 ? (
                        <span className="text-muted-foreground">{order.etaMinutes} min</span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
