"use client";

import * as React from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChartCardSkeleton } from "@/components/dashboard/skeletons";
import { ErrorState } from "@/components/dashboard/error-state";
import { useRealtimeAsyncData } from "@/hooks/use-dashboard-data";
import { fetchWeeklyRevenue } from "@/lib/mock-api";
import { formatCurrency, formatCompactNumber } from "@/lib/utils";

interface TooltipPayloadItem {
  value: number;
  name: string;
  color: string;
}

function ChartTooltip({
  active,
  payload,
  label,
  mode,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
  mode: "revenue" | "orders";
}) {
  if (!active || !payload?.length) return null;
  const value = payload[0].value;

  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 shadow-card-hover">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold text-foreground">
        {mode === "revenue" ? formatCurrency(value) : `${value} orders`}
      </p>
    </div>
  );
}

export function SalesChart() {
  const [mode, setMode] = React.useState<"revenue" | "orders">("revenue");
  const { data, isLoading, isError, refetch } = useRealtimeAsyncData(fetchWeeklyRevenue, ["orders"]);

  if (isLoading) return <ChartCardSkeleton />;
  if (isError || !data) return <ErrorState onRetry={refetch} />;

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
        <div>
          <CardTitle>Sales Analytics</CardTitle>
          <CardDescription>Daily revenue and order volume this week</CardDescription>
        </div>
        <Tabs value={mode} onValueChange={(v) => setMode(v as "revenue" | "orders")}>
          <TabsList>
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>
      <CardContent>
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            {mode === "revenue" ? (
              <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#16A34A" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="#16A34A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-border" />
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                  tickFormatter={(v) => formatCompactNumber(v)}
                  width={44}
                />
                <Tooltip content={<ChartTooltip mode="revenue" />} cursor={{ stroke: "#16A34A", strokeDasharray: 4 }} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#16A34A"
                  strokeWidth={2.5}
                  fill="url(#revenueFill)"
                  activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
                />
              </AreaChart>
            ) : (
              <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-border" />
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                  width={36}
                />
                <Tooltip content={<ChartTooltip mode="orders" />} cursor={{ fill: "hsl(var(--muted))" }} />
                <Bar dataKey="orders" fill="#F97316" radius={[6, 6, 0, 0]} maxBarSize={36} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
