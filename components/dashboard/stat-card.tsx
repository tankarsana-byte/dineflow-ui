"use client";

import { motion } from "framer-motion";
import {
  IndianRupee,
  ShoppingBag,
  Grid3x3,
  Users,
  Flame,
  Timer,
  ArrowUpRight,
  ArrowDownRight,
  type LucideIcon,
} from "lucide-react";

import type { StatCardData, StatIconKey } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<StatIconKey, LucideIcon> = {
  revenue: IndianRupee,
  orders: ShoppingBag,
  tables: Grid3x3,
  waiting: Users,
  kitchen: Flame,
  eta: Timer,
};

interface StatCardProps {
  stat: StatCardData;
  index?: number;
}

export function StatCard({ stat, index = 0 }: StatCardProps) {
  const Icon = ICON_MAP[stat.icon];
  const isUp = stat.trend === "up";
  const isPositiveContext = stat.id === "waiting" || stat.id === "eta" ? !isUp : isUp;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: "easeOut" }}
      whileHover={{ y: -3 }}
    >
      <Card className="group relative overflow-hidden hover:shadow-card-hover">
        <div
          className={cn(
            "pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-gradient-to-br opacity-[0.08] transition-transform duration-300 group-hover:scale-125",
            stat.gradient
          )}
        />
        <CardContent className="relative p-5">
          <div className="flex items-start justify-between">
            <div className="min-w-0 space-y-1.5">
              <p className="truncate text-xs font-medium text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold tracking-tight">{stat.value}</p>
              <div className="flex items-center gap-1.5">
                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-semibold",
                    isPositiveContext
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
                      : "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400"
                  )}
                >
                  {isUp ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3" />
                  )}
                  {Math.abs(stat.change)}%
                </span>
                <span className="truncate text-[11px] text-muted-foreground">
                  {stat.description}
                </span>
              </div>
            </div>
            <div
              className={cn(
                "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-soft transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3",
                stat.gradient
              )}
            >
              <Icon className="h-5 w-5" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
