import type { LucideIcon } from "lucide-react";

// ---------------------------------------------------------------------------
// Shared / generic
// ---------------------------------------------------------------------------

export type Trend = "up" | "down" | "neutral";

/** Generic wrapper every mock API call resolves to. Swap the API layer for
 * Supabase later without touching any component that consumes this shape. */
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  error: string | null;
  timestamp: string;
}

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number | string;
}

// ---------------------------------------------------------------------------
// Statistics
// ---------------------------------------------------------------------------

export type StatIconKey =
  | "revenue"
  | "orders"
  | "tables"
  | "waiting"
  | "kitchen"
  | "eta";

export interface StatCardData {
  id: string;
  label: string;
  value: string;
  rawValue: number;
  change: number;
  trend: Trend;
  icon: StatIconKey;
  suffix?: string;
  description: string;
  gradient: string;
}

// ---------------------------------------------------------------------------
// Sales analytics
// ---------------------------------------------------------------------------

export interface RevenuePoint {
  day: string;
  date: string;
  revenue: number;
  orders: number;
}

// ---------------------------------------------------------------------------
// Menu / dishes
// ---------------------------------------------------------------------------

export interface PopularDish {
  id: string;
  name: string;
  category: string;
  image: string;
  unitsSold: number;
  revenue: number;
  percentOfTop: number;
  trend: Trend;
}

// ---------------------------------------------------------------------------
// Kitchen
// ---------------------------------------------------------------------------

export type KitchenStage = "pending" | "cooking" | "ready" | "delayed";

export interface KitchenStatusItem {
  stage: KitchenStage;
  label: string;
  count: number;
  percent: number;
  color: string;
}

export interface KitchenTicket {
  id: string;
  orderId: string;
  dish: string;
  table: string;
  stage: KitchenStage;
  elapsedMinutes: number;
  targetMinutes: number;
  station: string;
  /** Optional — populated from live orders when set. Additive fields only;
   * omitted entirely renders exactly as before. */
  priority?: "normal" | "high";
  specialInstructions?: string;
}

// ---------------------------------------------------------------------------
// Inventory
// ---------------------------------------------------------------------------

export type StockLevel = "healthy" | "low" | "critical";

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  unit: string;
  remaining: number;
  threshold: number;
  capacity: number;
  level: StockLevel;
  supplier: string;
  lastRestocked: string;
}

// ---------------------------------------------------------------------------
// Orders
// ---------------------------------------------------------------------------

export type OrderStatus =
  | "pending"
  | "cooking"
  | "ready"
  | "served"
  | "delayed"
  | "cancelled";

export interface OrderLineItem {
  name: string;
  quantity: number;
}

export interface Order {
  id: string;
  table: string;
  customerName: string;
  items: OrderLineItem[];
  itemCount: number;
  total: number;
  status: OrderStatus;
  etaMinutes: number;
  placedAt: string;
  waiter: string;
}

// ---------------------------------------------------------------------------
// Tables
// ---------------------------------------------------------------------------

export type TableStatus = "available" | "occupied" | "reserved" | "cleaning";

export interface RestaurantTable {
  id: string;
  label: string;
  seats: number;
  status: TableStatus;
  section: string;
  occupiedSince?: string;
  reservedFor?: string;
  server?: string;
}

// ---------------------------------------------------------------------------
// AI feature placeholders
// ---------------------------------------------------------------------------

export interface HealthScoreMetric {
  label: string;
  score: number;
  status: Trend;
}

export interface AiSuggestion {
  id: string;
  title: string;
  description: string;
  impact: "high" | "medium" | "low";
  category: string;
}
