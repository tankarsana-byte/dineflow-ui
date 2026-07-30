import type {
  ApiResponse,
  StatCardData,
  RevenuePoint,
  PopularDish,
  KitchenStatusItem,
  KitchenTicket,
  InventoryItem,
  Order,
  RestaurantTable,
} from "@/types";
import {
  fetchStats as fetchStatsService,
  fetchWeeklyRevenue as fetchWeeklyRevenueService,
  fetchPopularDishes as fetchPopularDishesService,
  fetchRecentOrders as fetchRecentOrdersService,
  fetchTables as fetchTablesService,
} from "@/services/dashboardService";
import {
  fetchKitchenStatus as fetchKitchenStatusService,
  fetchKitchenTickets as fetchKitchenTicketsService,
} from "@/services/kitchenService";
import {
  fetchInventory as fetchInventoryService,
  fetchInventoryAlerts as fetchInventoryAlertsService,
} from "@/services/inventoryService";

/**
 * -----------------------------------------------------------------------
 * API layer (live)
 * -----------------------------------------------------------------------
 * This file used to hold static mock data. It's kept in place — with the
 * exact same function names and `ApiResponse<T>` shape — purely as a
 * compatibility layer so none of the existing dashboard components need
 * to change their imports. Every function below now delegates to the
 * real service layer in `services/`, which talks to Supabase.
 *
 * Components still never call Supabase directly: the call chain is
 * component -> lib/mock-api.ts -> services/*.ts -> Supabase.
 * -----------------------------------------------------------------------
 */

export async function fetchStats(): Promise<ApiResponse<StatCardData[]>> {
  return fetchStatsService();
}

export async function fetchWeeklyRevenue(): Promise<ApiResponse<RevenuePoint[]>> {
  return fetchWeeklyRevenueService();
}

export async function fetchPopularDishes(): Promise<ApiResponse<PopularDish[]>> {
  return fetchPopularDishesService();
}

export async function fetchKitchenStatus(): Promise<ApiResponse<KitchenStatusItem[]>> {
  return fetchKitchenStatusService();
}

export async function fetchKitchenTickets(): Promise<ApiResponse<KitchenTicket[]>> {
  return fetchKitchenTicketsService();
}

export async function fetchInventoryAlerts(): Promise<ApiResponse<InventoryItem[]>> {
  return fetchInventoryAlertsService();
}

export async function fetchInventory(): Promise<ApiResponse<InventoryItem[]>> {
  return fetchInventoryService();
}

export async function fetchRecentOrders(): Promise<ApiResponse<Order[]>> {
  return fetchRecentOrdersService();
}

export async function fetchTables(): Promise<ApiResponse<RestaurantTable[]>> {
  return fetchTablesService();
}
