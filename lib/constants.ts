import {
  LayoutDashboard,
  ChefHat,
  ClipboardList,
  UtensilsCrossed,
  Boxes,
  Grid3x3,
  BarChart3,
  Sparkles,
  Settings,
} from "lucide-react";
import type { NavItem, OrderStatus, TableStatus, KitchenStage, StockLevel } from "@/types";

export const APP_NAME = "DineFlow AI";
export const APP_TAGLINE = "Restaurant Operating System";
export const RESTAURANT_NAME = "The Green Fork Bistro";

export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Kitchen", href: "/dashboard/kitchen", icon: ChefHat, badge: 6 },
  { label: "Orders", href: "/dashboard/orders", icon: ClipboardList, badge: 12 },
  { label: "Menu", href: "/dashboard/menu", icon: UtensilsCrossed },
  { label: "Inventory", href: "/dashboard/inventory", icon: Boxes, badge: 3 },
  { label: "Tables", href: "/dashboard/tables", icon: Grid3x3 },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { label: "AI Assistant", href: "/dashboard/ai-assistant", icon: Sparkles },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export const ORDER_STATUS_STYLES: Record<
  OrderStatus,
  { label: string; className: string; dot: string }
> = {
  pending: {
    label: "Pending",
    className: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
    dot: "bg-slate-400",
  },
  cooking: {
    label: "Cooking",
    className: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400",
    dot: "bg-secondary-500",
  },
  ready: {
    label: "Ready",
    className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400",
    dot: "bg-primary-600",
  },
  served: {
    label: "Served",
    className: "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-400",
    dot: "bg-accent-500",
  },
  delayed: {
    label: "Delayed",
    className: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400",
    dot: "bg-red-500",
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400",
    dot: "bg-slate-400",
  },
};

export const TABLE_STATUS_STYLES: Record<
  TableStatus,
  { label: string; className: string; ring: string }
> = {
  available: {
    label: "Available",
    className:
      "bg-emerald-50 border-emerald-300 text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-400",
    ring: "ring-emerald-400",
  },
  occupied: {
    label: "Occupied",
    className:
      "bg-orange-50 border-orange-300 text-orange-700 dark:bg-orange-950/40 dark:border-orange-800 dark:text-orange-400",
    ring: "ring-orange-400",
  },
  reserved: {
    label: "Reserved",
    className:
      "bg-sky-50 border-sky-300 text-sky-700 dark:bg-sky-950/40 dark:border-sky-800 dark:text-sky-400",
    ring: "ring-sky-400",
  },
  cleaning: {
    label: "Cleaning",
    className:
      "bg-slate-100 border-slate-300 text-slate-600 dark:bg-slate-800/60 dark:border-slate-700 dark:text-slate-400",
    ring: "ring-slate-400",
  },
};

export const KITCHEN_STAGE_STYLES: Record<
  KitchenStage,
  { label: string; barClassName: string; textClassName: string }
> = {
  pending: {
    label: "Pending",
    barClassName: "bg-slate-400",
    textClassName: "text-slate-600 dark:text-slate-400",
  },
  cooking: {
    label: "Cooking",
    barClassName: "bg-secondary-500",
    textClassName: "text-secondary-600 dark:text-secondary-400",
  },
  ready: {
    label: "Ready",
    barClassName: "bg-primary-600",
    textClassName: "text-primary-700 dark:text-primary-400",
  },
  delayed: {
    label: "Delayed",
    barClassName: "bg-red-500",
    textClassName: "text-red-600 dark:text-red-400",
  },
};

export const STOCK_LEVEL_STYLES: Record<
  StockLevel,
  { label: string; className: string; barClassName: string }
> = {
  healthy: {
    label: "Healthy",
    className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400",
    barClassName: "bg-primary-600",
  },
  low: {
    label: "Low Stock",
    className: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400",
    barClassName: "bg-secondary-500",
  },
  critical: {
    label: "Critical",
    className: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400",
    barClassName: "bg-red-500",
  },
};

export const MOCK_API_DELAY_MS = 650;
