import { supabase, getActiveRestaurantId, setActiveRestaurantId } from "@/lib/supabase";
import type { ApiResponse } from "@/types";
import type {
  OrderStatusDb,
  TableStatusDb,
} from "@/lib/database.types";
import type { OrderStatus, TableStatus, StockLevel } from "@/types";

/**
 * -----------------------------------------------------------------------
 * Shared service utilities
 * -----------------------------------------------------------------------
 * Every service module (dashboardService, kitchenService, ...) imports
 * from here instead of duplicating restaurant-scoping, response shaping,
 * or status-mapping logic. Components never import this file directly —
 * they only ever go through the individual service modules.
 * -----------------------------------------------------------------------
 */

export function ok<T>(data: T): ApiResponse<T> {
  return { data, success: true, error: null, timestamp: new Date().toISOString() };
}

export function fail<T>(error: unknown, fallback: T): ApiResponse<T> {
  const message =
    error instanceof Error ? error.message : typeof error === "string" ? error : "Unexpected error.";
  return { data: fallback, success: false, error: message, timestamp: new Date().toISOString() };
}

/**
 * Resolves which restaurant's data to show. In this hackathon build there
 * is one restaurant per deployment, so we just cache the first row we
 * find. Swap this for `profile.restaurant_id` once staff accounts carry
 * a restaurant assignment.
 */
let cachedRestaurantId: string | null = null;

export async function resolveRestaurantId(): Promise<string> {
  if (cachedRestaurantId) return cachedRestaurantId;

  const stored = getActiveRestaurantId();
  if (stored) {
    cachedRestaurantId = stored;
    return stored;
  }

  const { data, error } = await supabase.from("restaurants").select("id").limit(1).single();

  if (error || !data) {
    throw new Error(
      error?.message ?? "No restaurant found. Create a row in the `restaurants` table first."
    );
  }

  cachedRestaurantId = data.id;
  setActiveRestaurantId(data.id);
  return data.id;
}

// ---------------------------------------------------------------------------
// Status mapping — backend enum values <-> UI enum values
// ---------------------------------------------------------------------------
// The backend contract uses `placed`/`empty` while the existing UI types
// (types/index.ts) use `pending`/`available`. Mapping here keeps every
// existing component untouched.

const ORDER_STATUS_DB_TO_UI: Record<OrderStatusDb, OrderStatus> = {
  placed: "pending",
  cooking: "cooking",
  ready: "ready",
  served: "served",
  cancelled: "cancelled",
};

export function mapOrderStatus(status: OrderStatusDb, isDelayed: boolean): OrderStatus {
  if (isDelayed && (status === "placed" || status === "cooking")) return "delayed";
  return ORDER_STATUS_DB_TO_UI[status];
}

const TABLE_STATUS_DB_TO_UI: Record<TableStatusDb, TableStatus> = {
  empty: "available",
  occupied: "occupied",
  reserved: "reserved",
  cleaning: "cleaning",
};

export function mapTableStatus(status: TableStatusDb): TableStatus {
  return TABLE_STATUS_DB_TO_UI[status];
}

export function stockLevel(currentStock: number, threshold: number): StockLevel {
  if (currentStock <= threshold * 0.5) return "critical";
  if (currentStock <= threshold) return "low";
  return "healthy";
}

// ---------------------------------------------------------------------------
// Date helpers
// ---------------------------------------------------------------------------

export function startOfDay(date: Date = new Date()): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function daysAgo(n: number, from: Date = new Date()): Date {
  const d = startOfDay(from);
  d.setDate(d.getDate() - n);
  return d;
}

export function formatShortTime(iso: string): string {
  return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", hour12: true }).format(
    new Date(iso)
  );
}

export function minutesBetween(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / 60000);
}

export function minutesSince(iso: string): number {
  return minutesBetween(new Date(iso), new Date());
}
