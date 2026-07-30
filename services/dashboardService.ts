import { supabase } from "@/lib/supabase";
import type {
  ApiResponse,
  StatCardData,
  RevenuePoint,
  PopularDish,
  Order,
  RestaurantTable,
  Trend,
} from "@/types";
import {
  ok,
  fail,
  resolveRestaurantId,
  mapOrderStatus,
  mapTableStatus,
  startOfDay,
  daysAgo,
  formatShortTime,
} from "@/services/_shared";
import { fetchQueueSummary } from "@/services/queueService";

/**
 * -----------------------------------------------------------------------
 * Dashboard service
 * -----------------------------------------------------------------------
 * Owns every query that feeds the main dashboard: stat cards, the sales
 * chart, popular dishes, the recent orders table, and the table-status
 * grid. Components never call Supabase directly — they go through
 * `lib/mock-api.ts`, which now delegates to the functions below.
 * -----------------------------------------------------------------------
 */

const CATEGORY_EMOJI: Record<string, string> = {
  "main course": "🍛",
  italian: "🍕",
  chinese: "🍜",
  beverages: "🥤",
  dessert: "🍰",
  starters: "🥗",
  breakfast: "🍳",
  seafood: "🦐",
  bakery: "🥐",
};

function emojiForCategory(category: string | null | undefined): string {
  if (!category) return "🍽️";
  return CATEGORY_EMOJI[category.trim().toLowerCase()] ?? "🍽️";
}

async function ordersInWindow(restaurantId: string, from: Date, to: Date) {
  const { data, error } = await supabase
    .from("orders")
    .select("id, status, total_amount, created_at, estimated_ready_at")
    .eq("restaurant_id", restaurantId)
    .gte("created_at", from.toISOString())
    .lt("created_at", to.toISOString());

  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function fetchStats(): Promise<ApiResponse<StatCardData[]>> {
  try {
    const restaurantId = await resolveRestaurantId();
    const today = startOfDay();
    const tomorrow = daysAgo(-1, today);
    const yesterday = daysAgo(1, today);

    const [todayOrders, yesterdayOrders, tables, queueSummary] = await Promise.all([
      ordersInWindow(restaurantId, today, tomorrow),
      ordersInWindow(restaurantId, yesterday, today),
      supabase.from("restaurant_tables").select("status").eq("restaurant_id", restaurantId),
      fetchQueueSummary(),
    ]);

    if (tables.error) throw new Error(tables.error.message);
    if (!queueSummary.success) throw new Error(queueSummary.error ?? "Failed to load queue.");

    const activeToday = todayOrders.filter((o) => o.status !== "cancelled");
    const activeYesterday = yesterdayOrders.filter((o) => o.status !== "cancelled");

    const revenueToday = activeToday.reduce((sum, o) => sum + Number(o.total_amount ?? 0), 0);
    const revenueYesterday = activeYesterday.reduce((sum, o) => sum + Number(o.total_amount ?? 0), 0);

    const ordersToday = activeToday.length;
    const ordersYesterday = activeYesterday.length;

    const tableRows = tables.data ?? [];
    const occupiedCount = tableRows.filter((t) => t.status === "occupied").length;
    const totalTables = tableRows.length || 1;
    const occupancyRate = Math.round((occupiedCount / totalTables) * 100);

    const waitingCount = queueSummary.data.waitingCount;
    const avgWait = queueSummary.data.avgWaitMinutes;

    const cookingOrPlaced = activeToday.filter((o) => o.status === "placed" || o.status === "cooking");
    const readyOrServed = activeToday.filter((o) => o.status === "ready" || o.status === "served");
    const kitchenDenominator = cookingOrPlaced.length + readyOrServed.length || 1;
    const kitchenLoad = Math.round((cookingOrPlaced.length / kitchenDenominator) * 100);

    const activeWithEta = activeToday.filter(
      (o) => (o.status === "placed" || o.status === "cooking") && o.estimated_ready_at
    );
    const avgEta = activeWithEta.length
      ? Math.round(
          activeWithEta.reduce((sum, o) => {
            const mins = (new Date(o.estimated_ready_at!).getTime() - Date.now()) / 60000;
            return sum + Math.max(mins, 0);
          }, 0) / activeWithEta.length
        )
      : 0;

    const pctChange = (current: number, previous: number): number => {
      if (previous === 0) return current > 0 ? 100 : 0;
      return Math.round(((current - previous) / previous) * 1000) / 10;
    };

    const revenueChange = pctChange(revenueToday, revenueYesterday);
    const ordersChange = pctChange(ordersToday, ordersYesterday);

    const stats: StatCardData[] = [
      {
        id: "revenue",
        label: "Today's Revenue",
        value: new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: 0,
        }).format(revenueToday),
        rawValue: revenueToday,
        change: revenueChange,
        trend: revenueChange >= 0 ? "up" : "down",
        icon: "revenue",
        description: `vs ₹${revenueYesterday.toLocaleString("en-IN")} yesterday`,
        gradient: "from-primary-500 to-primary-700",
      },
      {
        id: "orders",
        label: "Total Orders",
        value: String(ordersToday),
        rawValue: ordersToday,
        change: ordersChange,
        trend: ordersChange >= 0 ? "up" : "down",
        icon: "orders",
        description: `vs ${ordersYesterday} yesterday`,
        gradient: "from-accent-400 to-accent-600",
      },
      {
        id: "tables",
        label: "Occupied Tables",
        value: `${occupiedCount} / ${totalTables}`,
        rawValue: occupiedCount,
        change: 0,
        trend: "neutral",
        icon: "tables",
        description: `${occupancyRate}% occupancy rate`,
        gradient: "from-secondary-400 to-secondary-600",
      },
      {
        id: "waiting",
        label: "Customers Waiting",
        value: String(waitingCount),
        rawValue: waitingCount,
        change: 0,
        trend: waitingCount > 0 ? "up" : "neutral",
        icon: "waiting",
        description: avgWait ? `Avg. wait ${avgWait} min` : "No one in queue",
        gradient: "from-rose-400 to-rose-600",
      },
      {
        id: "kitchen",
        label: "Kitchen Load",
        value: `${kitchenLoad}%`,
        rawValue: kitchenLoad,
        change: 0,
        trend: kitchenLoad >= 70 ? "up" : "neutral",
        icon: "kitchen",
        suffix: "%",
        description: `${cookingOrPlaced.length} active tickets`,
        gradient: "from-orange-400 to-orange-600",
      },
      {
        id: "eta",
        label: "Avg. Food ETA",
        value: `${avgEta} min`,
        rawValue: avgEta,
        change: 0,
        trend: "neutral",
        icon: "eta",
        description: `${activeWithEta.length} orders in progress`,
        gradient: "from-sky-400 to-sky-600",
      },
    ];

    return ok(stats);
  } catch (error) {
    return fail(error, []);
  }
}

export async function fetchWeeklyRevenue(): Promise<ApiResponse<RevenuePoint[]>> {
  try {
    const restaurantId = await resolveRestaurantId();
    const from = daysAgo(6);
    const to = daysAgo(-1);

    const orders = await ordersInWindow(restaurantId, from, to);
    const active = orders.filter((o) => o.status !== "cancelled");

    const buckets = new Map<string, { revenue: number; orders: number; date: Date }>();
    for (let i = 6; i >= 0; i--) {
      const d = daysAgo(i);
      buckets.set(d.toDateString(), { revenue: 0, orders: 0, date: d });
    }

    for (const order of active) {
      const day = startOfDay(new Date(order.created_at)).toDateString();
      const bucket = buckets.get(day);
      if (!bucket) continue;
      bucket.revenue += Number(order.total_amount ?? 0);
      bucket.orders += 1;
    }

    const points: RevenuePoint[] = Array.from(buckets.values()).map(({ revenue, orders: count, date }) => ({
      day: new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(date),
      date: new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(date),
      revenue,
      orders: count,
    }));

    return ok(points);
  } catch (error) {
    return fail(error, []);
  }
}

export async function fetchPopularDishes(): Promise<ApiResponse<PopularDish[]>> {
  try {
    const restaurantId = await resolveRestaurantId();
    const today = startOfDay();
    const tomorrow = daysAgo(-1, today);
    const yesterday = daysAgo(1, today);

    const [{ data: todayOrders, error: todayErr }, { data: yesterdayOrders, error: yesterdayErr }] =
      await Promise.all([
        supabase
          .from("orders")
          .select("id")
          .eq("restaurant_id", restaurantId)
          .neq("status", "cancelled")
          .gte("created_at", today.toISOString())
          .lt("created_at", tomorrow.toISOString()),
        supabase
          .from("orders")
          .select("id")
          .eq("restaurant_id", restaurantId)
          .neq("status", "cancelled")
          .gte("created_at", yesterday.toISOString())
          .lt("created_at", today.toISOString()),
      ]);

    if (todayErr) throw new Error(todayErr.message);
    if (yesterdayErr) throw new Error(yesterdayErr.message);

    const todayIds = (todayOrders ?? []).map((o) => o.id);
    const yesterdayIds = (yesterdayOrders ?? []).map((o) => o.id);

    const aggregate = async (orderIds: string[]) => {
      if (orderIds.length === 0) return new Map<string, { name: string; category: string; units: number; revenue: number }>();
      const { data, error } = await supabase
        .from("order_items")
        .select("menu_item_id, quantity, unit_price, menu_items(name, category)")
        .in("order_id", orderIds);
      if (error) throw new Error(error.message);

      const map = new Map<string, { name: string; category: string; units: number; revenue: number }>();
      for (const row of data ?? []) {
        const menuItem = row.menu_items as unknown as { name: string; category: string | null } | null;
        const key = row.menu_item_id;
        const existing = map.get(key) ?? {
          name: menuItem?.name ?? "Unknown dish",
          category: menuItem?.category ?? "Other",
          units: 0,
          revenue: 0,
        };
        existing.units += Number(row.quantity ?? 0);
        existing.revenue += Number(row.quantity ?? 0) * Number(row.unit_price ?? 0);
        map.set(key, existing);
      }
      return map;
    };

    const [todayMap, yesterdayMap] = await Promise.all([aggregate(todayIds), aggregate(yesterdayIds)]);

    const sorted = Array.from(todayMap.entries()).sort((a, b) => b[1].units - a[1].units);
    const topUnits = sorted[0]?.[1].units ?? 1;

    const dishes: PopularDish[] = sorted.slice(0, 8).map(([id, info]) => {
      const prevUnits = yesterdayMap.get(id)?.units ?? 0;
      let trend: Trend = "neutral";
      if (info.units > prevUnits) trend = "up";
      else if (info.units < prevUnits) trend = "down";

      return {
        id,
        name: info.name,
        category: info.category,
        image: emojiForCategory(info.category),
        unitsSold: info.units,
        revenue: Math.round(info.revenue),
        percentOfTop: Math.round((info.units / topUnits) * 100),
        trend,
      };
    });

    return ok(dishes);
  } catch (error) {
    return fail(error, []);
  }
}

export async function fetchRecentOrders(): Promise<ApiResponse<Order[]>> {
  try {
    const restaurantId = await resolveRestaurantId();

    const { data, error } = await supabase
      .from("orders")
      .select(
        "id, status, total_amount, created_at, estimated_ready_at, waiter_name, restaurant_tables(table_number), order_items(quantity, menu_items(name))"
      )
      .eq("restaurant_id", restaurantId)
      .order("created_at", { ascending: false })
      .limit(25);

    if (error) throw new Error(error.message);

    const now = Date.now();
    const orders: Order[] = (data ?? []).map((row) => {
      const table = row.restaurant_tables as unknown as { table_number: string } | null;
      const items = (row.order_items as unknown as { quantity: number; menu_items: { name: string } | null }[]) ?? [];
      const etaMs = row.estimated_ready_at ? new Date(row.estimated_ready_at).getTime() - now : 0;
      const etaMinutes = Math.round(etaMs / 60000);
      const isDelayed = etaMinutes < 0 && (row.status === "placed" || row.status === "cooking");

      return {
        id: `#ORD-${row.id.slice(0, 6).toUpperCase()}`,
        table: table?.table_number ?? "—",
        customerName: row.waiter_name ?? "Walk-in",
        items: items.map((i) => ({ name: i.menu_items?.name ?? "Item", quantity: i.quantity })),
        itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
        total: Number(row.total_amount ?? 0),
        status: mapOrderStatus(row.status, isDelayed),
        etaMinutes,
        placedAt: formatShortTime(row.created_at),
        waiter: row.waiter_name ?? "—",
      };
    });

    return ok(orders);
  } catch (error) {
    return fail(error, []);
  }
}

export async function fetchTables(): Promise<ApiResponse<RestaurantTable[]>> {
  try {
    const restaurantId = await resolveRestaurantId();

    const { data, error } = await supabase
      .from("restaurant_tables")
      .select("id, table_number, seats, status, section, occupied_since, reserved_for, server_name")
      .eq("restaurant_id", restaurantId)
      .order("table_number", { ascending: true });

    if (error) throw new Error(error.message);

    const tables: RestaurantTable[] = (data ?? []).map((row) => ({
      id: row.id,
      label: row.table_number,
      seats: row.seats,
      status: mapTableStatus(row.status),
      section: row.section ?? "Main Hall",
      occupiedSince: row.occupied_since ? formatShortTime(row.occupied_since) : undefined,
      reservedFor: row.reserved_for ? formatShortTime(row.reserved_for) : undefined,
      server: row.server_name ?? undefined,
    }));

    return ok(tables);
  } catch (error) {
    return fail(error, []);
  }
}
