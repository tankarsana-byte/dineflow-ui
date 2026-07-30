import { supabase } from "@/lib/supabase";
import type { ApiResponse, InventoryItem } from "@/types";
import { ok, fail, resolveRestaurantId, stockLevel } from "@/services/_shared";

/**
 * -----------------------------------------------------------------------
 * Inventory service
 * -----------------------------------------------------------------------
 * `current_stock <= low_stock_threshold` means low stock, per the backend
 * contract. We additionally split "low" into low/critical (below 50% of
 * threshold) purely for the UI's three-tier badge — the underlying alert
 * rule from the contract is unchanged.
 * -----------------------------------------------------------------------
 */

function relativeRestockLabel(iso: string | null): string {
  if (!iso) return "Unknown";
  const then = new Date(iso);
  const diffMs = Date.now() - then.getTime();
  const diffDays = Math.floor(diffMs / 86_400_000);
  if (diffDays <= 0) return "Today";
  if (diffDays === 1) return "1 day ago";
  return `${diffDays} days ago`;
}

async function getInventoryRows() {
  const restaurantId = await resolveRestaurantId();

  const { data, error } = await supabase
    .from("inventory")
    .select(
      "id, current_stock, low_stock_threshold, capacity, supplier, last_restocked_at, ingredients(name, unit)"
    )
    .eq("restaurant_id", restaurantId)
    .order("current_stock", { ascending: true });

  if (error) throw new Error(error.message);

  const items: InventoryItem[] = (data ?? []).map((row) => {
    const ingredient = row.ingredients as unknown as { name: string; unit: string } | null;
    const threshold = Number(row.low_stock_threshold ?? 0);
    const remaining = Number(row.current_stock ?? 0);
    const capacity = Number(row.capacity ?? (threshold * 3 || 1));

    return {
      id: row.id,
      name: ingredient?.name ?? "Unnamed ingredient",
      category: "Ingredient",
      unit: ingredient?.unit ?? "unit",
      remaining,
      threshold,
      capacity,
      level: stockLevel(remaining, threshold),
      supplier: row.supplier ?? "Unassigned supplier",
      lastRestocked: relativeRestockLabel(row.last_restocked_at),
    };
  });

  return items;
}

export async function fetchInventory(): Promise<ApiResponse<InventoryItem[]>> {
  try {
    const items = await getInventoryRows();
    return ok(items);
  } catch (error) {
    return fail(error, []);
  }
}

export async function fetchInventoryAlerts(): Promise<ApiResponse<InventoryItem[]>> {
  try {
    const items = await getInventoryRows();
    const LEVEL_RANK: Record<string, number> = { critical: 0, low: 1, healthy: 2 };
    const alerts = items
      .filter((item) => item.level !== "healthy")
      .sort((a, b) => LEVEL_RANK[a.level] - LEVEL_RANK[b.level]);
    return ok(alerts);
  } catch (error) {
    return fail(error, []);
  }
}
