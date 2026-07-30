import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/database.types";

/**
 * -----------------------------------------------------------------------
 * Supabase client (browser)
 * -----------------------------------------------------------------------
 * Single shared client for the whole app. Uses the public anon key, which
 * is safe to expose in client-side code — it is designed for this and is
 * constrained by RLS policies (see schema notes in database.types.ts).
 *
 * Realtime is configured with a slightly higher events-per-second budget
 * since the Kitchen Display System and dashboard can receive frequent
 * inserts/updates during service hours.
 * -----------------------------------------------------------------------
 */

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // Thrown at module load time so misconfiguration fails fast and loudly
  // instead of silently returning empty data everywhere.
  throw new Error(
    "Missing Supabase environment variables. Make sure NEXT_PUBLIC_SUPABASE_URL and " +
      "NEXT_PUBLIC_SUPABASE_ANON_KEY are set in .env.local."
  );
}

let client: SupabaseClient<Database> | null = null;

/** Returns the shared Supabase client, creating it once (lazy singleton). */
export function getSupabaseClient(): SupabaseClient<Database> {
  if (!client) {
    client = createClient<Database>(supabaseUrl!, supabaseAnonKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
      realtime: {
        params: {
          eventsPerSecond: 10,
        },
      },
    });
  }
  return client;
}

export const supabase = getSupabaseClient();

export const RESTAURANT_ID_STORAGE_KEY = "dineflow.activeRestaurantId";

/**
 * The dashboard is currently single-tenant per browser session (one
 * restaurant per logged-in staff account). If/when multi-restaurant
 * support is added, swap this for a value pulled from the authenticated
 * profile or a restaurant switcher in Settings.
 */
export function getActiveRestaurantId(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(RESTAURANT_ID_STORAGE_KEY);
}

export function setActiveRestaurantId(id: string): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(RESTAURANT_ID_STORAGE_KEY, id);
}
