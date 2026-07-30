import { supabase } from "@/lib/supabase";
import type { ApiResponse } from "@/types";
import { ok, fail } from "@/services/_shared";

/**
 * -----------------------------------------------------------------------
 * Notification service
 * -----------------------------------------------------------------------
 * `notifications.user_id` is scoped to the signed-in staff member, and
 * RLS is enabled on this table, so Supabase only ever returns rows for
 * the current session automatically — no extra restaurant filter needed
 * here.
 * -----------------------------------------------------------------------
 */

export interface NotificationItem {
  id: string;
  title: string;
  message: string | null;
  type: "order" | "inventory" | "queue" | "system";
  isRead: boolean;
  createdAt: string;
  timeAgo: string;
}

function timeAgo(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hr ago`;
  return `${Math.floor(hours / 24)} d ago`;
}

async function currentUserId(): Promise<string | null> {
  const { data } = await supabase.auth.getUser();
  return data.user?.id ?? null;
}

export async function fetchNotifications(): Promise<ApiResponse<NotificationItem[]>> {
  try {
    const userId = await currentUserId();
    if (!userId) return ok([]);

    const { data, error } = await supabase
      .from("notifications")
      .select("id, title, message, type, is_read, created_at")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(20);

    if (error) throw new Error(error.message);

    const items: NotificationItem[] = (data ?? []).map((row) => ({
      id: row.id,
      title: row.title,
      message: row.message,
      type: row.type,
      isRead: row.is_read,
      createdAt: row.created_at,
      timeAgo: timeAgo(row.created_at),
    }));

    return ok(items);
  } catch (error) {
    return fail(error, []);
  }
}

export async function markNotificationRead(id: string): Promise<ApiResponse<null>> {
  try {
    const { error } = await supabase.from("notifications").update({ is_read: true }).eq("id", id);
    if (error) throw new Error(error.message);
    return ok(null);
  } catch (error) {
    return fail(error, null);
  }
}

/**
 * Subscribes to new notifications for the current user in realtime.
 * Returns an unsubscribe function — call it on component unmount.
 */
export function subscribeToNotifications(onChange: () => void): () => void {
  const channel = supabase
    .channel("notifications-feed")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "notifications" },
      () => onChange()
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}
