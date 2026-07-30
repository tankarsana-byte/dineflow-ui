"use client";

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
import { Progress } from "@/components/ui/progress";
import { TableCardSkeleton } from "@/components/dashboard/skeletons";
import { ErrorState } from "@/components/dashboard/error-state";
import { useRealtimeAsyncData } from "@/hooks/use-dashboard-data";
import { fetchInventory } from "@/lib/mock-api";
import { STOCK_LEVEL_STYLES } from "@/lib/constants";

export function InventoryTable() {
  const { data, isLoading, isError, refetch } = useRealtimeAsyncData(fetchInventory, ["inventory"]);

  if (isLoading) return <TableCardSkeleton rows={6} />;
  if (isError || !data) return <ErrorState onRetry={refetch} />;

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Inventory</CardTitle>
        <CardDescription>Stock levels across every ingredient category</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Supplier</TableHead>
              <TableHead>Last Restocked</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item) => {
              const style = STOCK_LEVEL_STYLES[item.level];
              const percent = Math.round((item.remaining / item.capacity) * 100);
              return (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell className="text-muted-foreground">{item.category}</TableCell>
                  <TableCell className="w-48">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>
                          {item.remaining} {item.unit}
                        </span>
                        <span>{percent}%</span>
                      </div>
                      <Progress value={percent} className="h-1.5" indicatorClassName={style.barClassName} />
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{item.supplier}</TableCell>
                  <TableCell className="text-muted-foreground">{item.lastRestocked}</TableCell>
                  <TableCell className="text-right">
                    <Badge className={`${style.className} border-0`}>{style.label}</Badge>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
