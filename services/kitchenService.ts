import { supabase } from "@/lib/supabase";
import type { ApiResponse, KitchenStage, KitchenStatusItem, KitchenTicket } from "@/types";
import { ok, fail, resolveRestaurantId, minutesBetween } from "@/services/_shared";

/**
 * -----------------------------------------------------------------------
 * Kitchen service
 * -----------------------------------------------------------------------
 * Powers the Kitchen Display System (KDS): one ticket per order item,
 * grouped into pending / cooking / ready / delayed columns. A ticket is
 * "delayed" when it's still active past its estimated ready time —
 * everything else follows the order's live status.
 * -----------------------------------------------------------------------
 */

const STAGE_COLOR: Record<KitchenStage, string> = {
  pending: "bg-slate-400",
  cooking: "bg-secondary-500",
  ready: "bg-primary-600",
  delayed: "bg-red-500",
};

const STAGE_LABEL: Record<KitchenStage, string> = {
  pending: "Pending",
  cooking: "Cooking",
  ready: "Ready",
  delayed: "Delayed",
};

const DEFAULT_TARGET_MINUTES = 15;

async function getActiveTickets(): Promise<KitchenTicket[]> {
  const restaurantId = await resolveRestaurantId();

  const { data, error } = await supabase
    .from("orders")
    .select(
      "id, status, created_at, estimated_ready_at, special_instructions, restaurant_tables(table_number), order_items(id, quantity, station, menu_items(name))"
    )
    .eq("restaurant_id", restaurantId)
    .in("status", ["placed", "cooking", "ready"])
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);

  const now = new Date();
  const tickets: KitchenTicket[] = [];

  for (const order of data ?? []) {
    const table = order.restaurant_tables as unknown as { table_number: string } | null;
    const items =
      (order.order_items as unknown as {
        id: string;
        quantity: number;
        station: string | null;
        menu_items: { name: string } | null;
      }[]) ?? [];

    const createdAt = new Date(order.created_at);
    const targetAt = order.estimated_ready_at ? new Date(order.estimated_ready_at) : null;
    const elapsedMinutes = Math.max(minutesBetween(createdAt, now), 0);
    const targetMinutes = targetAt ? Math.max(minutesBetween(createdAt, targetAt), 1) : DEFAULT_TARGET_MINUTES;
    const isOverdue = targetAt ? now.getTime() > targetAt.getTime() : false;

    let stage: KitchenStage;
    if (order.status === "ready") stage = "ready";
    else if (isOverdue) stage = "delayed";
    else if (order.status === "cooking") stage = "cooking";
    else stage = "pending";

    for (const item of items.length > 0 ? items : [null]) {
      tickets.push({
        id: item ? `${order.id}-${item.id}` : order.id,
        orderId: `#ORD-${order.id.slice(0, 6).toUpperCase()}`,
        dish: item?.menu_items?.name ?? "Order item",
        table: table?.table_number ?? "—",
        stage,
        elapsedMinutes,
        targetMinutes,
        station: item?.station ?? "Kitchen",
        priority: elapsedMinutes > targetMinutes * 1.25 ? "high" : "normal",
        specialInstructions: order.special_instructions ?? undefined,
      });
    }
  }

  return tickets;
}

export async function fetchKitchenTickets(): Promise<ApiResponse<KitchenTicket[]>> {
  try {
    const tickets = await getActiveTickets();
    return ok(tickets);
  } catch (error) {
    return fail(error, []);
  }
}

export async function fetchKitchenStatus(): Promise<ApiResponse<KitchenStatusItem[]>> {
  try {
    const tickets = await getActiveTickets();
    const total = tickets.length || 1;
    const stages: KitchenStage[] = ["pending", "cooking", "ready", "delayed"];

    const status: KitchenStatusItem[] = stages.map((stage) => {
      const count = tickets.filter((t) => t.stage === stage).length;
      return {
        stage,
        label: STAGE_LABEL[stage],
        count,
        percent: Math.round((count / total) * 100),
        color: STAGE_COLOR[stage],
      };
    });

    return ok(status);
  } catch (error) {
    return fail(error, []);
  }
}
