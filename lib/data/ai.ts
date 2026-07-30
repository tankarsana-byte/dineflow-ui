import type { HealthScoreMetric, AiSuggestion } from "@/types";

export const healthScoreMetrics: HealthScoreMetric[] = [
  { label: "Order Accuracy", score: 96, status: "up" },
  { label: "Kitchen Efficiency", score: 84, status: "up" },
  { label: "Table Turnover", score: 78, status: "neutral" },
  { label: "Inventory Health", score: 61, status: "down" },
  { label: "Customer Satisfaction", score: 91, status: "up" },
];

export const overallHealthScore = 82;

export const aiSuggestions: AiSuggestion[] = [
  {
    id: "sugg-1",
    title: "Reorder Paneer before 6 PM",
    description:
      "Paneer stock will fall below service threshold within 3 hours based on today's order velocity.",
    impact: "high",
    category: "Inventory",
  },
  {
    id: "sugg-2",
    title: "Merge T-04 and T-05 for the 8-seat walk-in",
    description:
      "Combining adjacent tables reduces wait time for large parties by an estimated 11 minutes.",
    impact: "medium",
    category: "Table Optimization",
  },
  {
    id: "sugg-3",
    title: "Add a second cook to the Grill station",
    description:
      "Grill station is running 38% above average ticket time during the current dinner rush.",
    impact: "high",
    category: "Kitchen",
  },
  {
    id: "sugg-4",
    title: "Promote Cold Coffee in next 2 hours",
    description:
      "Afternoon heat historically lifts cold beverage orders by 22% — feature it on table tents.",
    impact: "low",
    category: "Sales",
  },
];

export interface TableOptimizerSuggestion {
  id: string;
  action: string;
  tables: string[];
  timeSavedMinutes: number;
}

export const tableOptimizerSuggestions: TableOptimizerSuggestion[] = [
  { id: "opt-1", action: "Merge for 8-seat party", tables: ["T-04", "T-05"], timeSavedMinutes: 11 },
  { id: "opt-2", action: "Pre-bus before next reservation", tables: ["T-19"], timeSavedMinutes: 6 },
  { id: "opt-3", action: "Shift walk-ins to Patio", tables: ["T-27", "T-28"], timeSavedMinutes: 9 },
];

export interface EtaPrediction {
  dish: string;
  predictedMinutes: number;
  confidence: number;
}

export const etaPredictions: EtaPrediction[] = [
  { dish: "Butter Chicken", predictedMinutes: 15, confidence: 92 },
  { dish: "Margherita Pizza", predictedMinutes: 13, confidence: 88 },
  { dish: "Chicken Biryani", predictedMinutes: 22, confidence: 85 },
  { dish: "Cold Coffee", predictedMinutes: 4, confidence: 97 },
];

export interface InventoryForecast {
  item: string;
  daysRemaining: number;
  recommendedOrderQty: string;
}

export const inventoryForecasts: InventoryForecast[] = [
  { item: "Paneer", daysRemaining: 0.5, recommendedOrderQty: "20 kg" },
  { item: "Mozzarella Cheese", daysRemaining: 0.8, recommendedOrderQty: "15 kg" },
  { item: "Tomatoes", daysRemaining: 1.4, recommendedOrderQty: "25 kg" },
  { item: "Chicken Breast", daysRemaining: 2.1, recommendedOrderQty: "22 kg" },
];
