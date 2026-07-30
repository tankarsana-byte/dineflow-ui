"use client";

import { Boxes, AlertCircle } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { inventoryForecasts } from "@/lib/data/ai";

export function InventoryPrediction() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-3 space-y-0">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-secondary-400 to-secondary-600 text-white shadow-soft">
          <Boxes className="h-5 w-5" />
        </div>
        <div>
          <CardTitle>Inventory Prediction</CardTitle>
          <CardDescription>Forecasted stock-out timing &amp; reorder amounts</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {inventoryForecasts.map((f) => (
          <div key={f.item} className="flex items-center justify-between gap-3 rounded-lg border border-border p-3">
            <div className="flex items-center gap-2.5">
              <AlertCircle
                className={`h-4 w-4 shrink-0 ${
                  f.daysRemaining < 1 ? "text-red-500" : "text-secondary-500"
                }`}
              />
              <div>
                <p className="text-sm font-medium">{f.item}</p>
                <p className="text-xs text-muted-foreground">
                  Runs out in {f.daysRemaining < 1 ? `${Math.round(f.daysRemaining * 24)}h` : `${f.daysRemaining}d`}
                </p>
              </div>
            </div>
            <Badge variant="outline" className="shrink-0 text-[11px]">
              Reorder {f.recommendedOrderQty}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
