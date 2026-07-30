"use client";

import { HeartPulse, TrendingUp, TrendingDown, Minus } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { healthScoreMetrics, overallHealthScore } from "@/lib/data/ai";
import type { Trend } from "@/types";

const TREND_ICON: Record<Trend, typeof TrendingUp> = {
  up: TrendingUp,
  down: TrendingDown,
  neutral: Minus,
};

const TREND_CLASS: Record<Trend, string> = {
  up: "text-primary-600",
  down: "text-red-500",
  neutral: "text-muted-foreground",
};

export function RestaurantHealthScore() {
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (overallHealthScore / 100) * circumference;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-3 space-y-0">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-400 to-rose-600 text-white shadow-soft">
          <HeartPulse className="h-5 w-5" />
        </div>
        <div>
          <CardTitle>Restaurant Health Score</CardTitle>
          <CardDescription>Composite score across operations</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
          <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
            <svg viewBox="0 0 120 120" className="h-36 w-36 -rotate-90">
              <circle cx="60" cy="60" r="54" fill="none" stroke="hsl(var(--muted))" strokeWidth="10" />
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="#16A34A"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                className="transition-all duration-700 ease-out"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-bold">{overallHealthScore}</span>
              <span className="text-xs text-muted-foreground">out of 100</span>
            </div>
          </div>

          <div className="w-full flex-1 space-y-3">
            {healthScoreMetrics.map((m) => {
              const TrendIcon = TREND_ICON[m.status];
              return (
                <div key={m.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">{m.label}</span>
                    <span className={`flex items-center gap-1 ${TREND_CLASS[m.status]}`}>
                      <TrendIcon className="h-3 w-3" />
                      {m.score}
                    </span>
                  </div>
                  <Progress value={m.score} className="h-1.5" />
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
