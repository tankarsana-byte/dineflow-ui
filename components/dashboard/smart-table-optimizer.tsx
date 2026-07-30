"use client";

import { Grid3x3, ArrowRight, Clock } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { tableOptimizerSuggestions } from "@/lib/data/ai";

export function SmartTableOptimizer() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-3 space-y-0">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent-400 to-accent-600 text-white shadow-soft">
          <Grid3x3 className="h-5 w-5" />
        </div>
        <div>
          <CardTitle>Smart Table Optimizer</CardTitle>
          <CardDescription>AI-recommended seating moves for tonight</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {tableOptimizerSuggestions.map((s) => (
          <div
            key={s.id}
            className="flex items-center justify-between gap-3 rounded-lg border border-border p-3"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium">{s.action}</p>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                {s.tables.map((t, i) => (
                  <span key={t} className="flex items-center gap-1">
                    <span className="rounded bg-muted px-1.5 py-0.5 font-medium text-foreground">{t}</span>
                    {i < s.tables.length - 1 && <ArrowRight className="h-3 w-3" />}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1 text-xs font-semibold text-primary-600">
              <Clock className="h-3.5 w-3.5" />
              -{s.timeSavedMinutes}m
            </div>
          </div>
        ))}
        <Button variant="outline" className="w-full" size="sm">
          Apply all recommendations
        </Button>
      </CardContent>
    </Card>
  );
}
