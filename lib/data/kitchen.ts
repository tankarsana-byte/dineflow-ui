import type { KitchenStatusItem, KitchenTicket } from "@/types";

export const kitchenStatusData: KitchenStatusItem[] = [
  { stage: "pending", label: "Pending", count: 5, percent: 21, color: "bg-slate-400" },
  { stage: "cooking", label: "Cooking", count: 9, percent: 47, color: "bg-secondary-500" },
  { stage: "ready", label: "Ready", count: 7, percent: 26, color: "bg-primary-600" },
  { stage: "delayed", label: "Delayed", count: 2, percent: 6, color: "bg-red-500" },
];

export const kitchenTicketsData: KitchenTicket[] = [
  { id: "kt-1", orderId: "#ORD-2291", dish: "Butter Chicken", table: "T-12", stage: "cooking", elapsedMinutes: 9, targetMinutes: 15, station: "Grill" },
  { id: "kt-2", orderId: "#ORD-2292", dish: "Margherita Pizza", table: "T-04", stage: "ready", elapsedMinutes: 14, targetMinutes: 14, station: "Oven" },
  { id: "kt-3", orderId: "#ORD-2293", dish: "Veg Hakka Noodles", table: "T-19", stage: "delayed", elapsedMinutes: 22, targetMinutes: 12, station: "Wok" },
  { id: "kt-4", orderId: "#ORD-2294", dish: "Paneer Tikka", table: "T-07", stage: "pending", elapsedMinutes: 1, targetMinutes: 16, station: "Tandoor" },
  { id: "kt-5", orderId: "#ORD-2295", dish: "Cold Coffee", table: "T-22", stage: "ready", elapsedMinutes: 3, targetMinutes: 4, station: "Beverage" },
];
