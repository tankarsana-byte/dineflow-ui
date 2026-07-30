import { supabase } from "@/lib/supabase";
import type { ApiResponse } from "@/types";
import { ok, fail, resolveRestaurantId } from "@/services/_shared";

/**
 * -----------------------------------------------------------------------
 * Queue service
 * -----------------------------------------------------------------------
 * Wraps the `queue` table (walk-ins waiting for a table). Realtime is
 * enabled on this table per the backend contract, so subscribers refetch
 * this on every insert/update to keep "Customers Waiting" current.
 * -----------------------------------------------------------------------
 */

export interface QueueSummary {
  waitingCount: number;
  avgWaitMinutes: number;
}

export async function fetchQueueSummary(): Promise<ApiResponse<QueueSummary>> {
  try {
    const restaurantId = await resolveRestaurantId();

    const { data, error } = await supabase
      .from("queue")
      .select("estimated_wait_minutes")
      .eq("restaurant_id", restaurantId)
      .eq("status", "waiting");

    if (error) throw new Error(error.message);

    const rows = data ?? [];
    const avgWaitMinutes = rows.length
      ? Math.round(rows.reduce((sum, r) => sum + Number(r.estimated_wait_minutes ?? 0), 0) / rows.length)
      : 0;

    return ok({ waitingCount: rows.length, avgWaitMinutes });
  } catch (error) {
    return fail(error, { waitingCount: 0, avgWaitMinutes: 0 });
  }
}
