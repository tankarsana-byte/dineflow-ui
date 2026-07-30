"use client";

import { Timer } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { etaPredictions } from "@/lib/data/ai";

export function FoodEtaPrediction() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-3 space-y-0">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 text-white shadow-soft">
          <Timer className="h-5 w-5" />
        </div>
        <div>
          <CardTitle>Food ETA Prediction</CardTitle>
          <CardDescription>Model-predicted prep time by dish</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {etaPredictions.map((p) => (
          <div key={p.dish} className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{p.dish}</span>
              <span className="text-muted-foreground">{p.predictedMinutes} min</span>
            </div>
            <div className="flex items-center gap-2">
              <Progress value={p.confidence} className="h-1.5 flex-1" indicatorClassName="bg-accent-500" />
              <span className="w-10 shrink-0 text-right text-[11px] text-muted-foreground">
                {p.confidence}%
              </span>
            </div>
          </div>
        ))}
        <p className="pt-1 text-[11px] text-muted-foreground">
          Confidence score reflects historical prep-time accuracy per dish.
        </p>
      </CardContent>
    </Card>
  );
}
