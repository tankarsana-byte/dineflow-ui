/**
 * -----------------------------------------------------------------------
 * Database row types — DineFlow AI (Supabase)
 * -----------------------------------------------------------------------
 * Hand-written to match the backend contract shared by the API team
 * (13 tables, realtime on orders/queue/menu_items/notifications, RLS on
 * profiles/orders/queue only). If a column name in your actual
 * schema.sql differs from what's declared here, this is the ONLY file
 * you should need to touch — every service imports its row shapes from
 * here rather than inlining column names.
 * -----------------------------------------------------------------------
 */

export type OrderStatusDb = "placed" | "cooking" | "ready" | "served" | "cancelled";
export type TableStatusDb = "empty" | "occupied" | "reserved" | "cleaning";
export type QueueStatusDb = "waiting" | "seated" | "cancelled";
export type NotificationTypeDb = "order" | "inventory" | "queue" | "system";

export interface ProfileRow {
  id: string;
  full_name: string | null;
  email: string | null;
  role: "customer" | "staff" | "kitchen" | "manager" | "admin";
  created_at: string;
}

export interface RestaurantRow {
  id: string;
  name: string;
  created_at: string;
}

export interface RestaurantTableRow {
  id: string;
  restaurant_id: string;
  table_number: string;
  seats: number;
  status: TableStatusDb;
  section: string | null;
  occupied_since: string | null;
  reserved_for: string | null;
  server_name: string | null;
}

export interface MenuItemRow {
  id: string;
  restaurant_id: string;
  name: string;
  category: string | null;
  price: number;
  is_veg: boolean;
  is_available: boolean;
  spice_level: string | null;
  image_url: string | null;
  created_at: string;
}

export interface DishCustomizationRow {
  id: string;
  menu_item_id: string;
  name: string;
  price_delta: number;
}

export interface IngredientRow {
  id: string;
  name: string;
  unit: string;
}

export interface MenuItemIngredientRow {
  menu_item_id: string;
  ingredient_id: string;
  quantity: number;
}

export interface InventoryRow {
  id: string;
  ingredient_id: string;
  restaurant_id: string;
  current_stock: number;
  low_stock_threshold: number;
  capacity: number | null;
  supplier: string | null;
  last_restocked_at: string | null;
  // Joined at query time via `ingredients(name, unit)`; not a real column.
  ingredients?: Pick<IngredientRow, "name" | "unit"> | null;
}

export interface QueueRow {
  id: string;
  restaurant_id: string;
  customer_id: string | null;
  customer_name: string | null;
  party_size: number;
  status: QueueStatusDb;
  estimated_wait_minutes: number | null;
  created_at: string;
}

export interface OrderRow {
  id: string;
  restaurant_id: string;
  table_id: string | null;
  customer_id: string | null;
  status: OrderStatusDb;
  total_amount: number;
  special_instructions: string | null;
  waiter_name: string | null;
  estimated_ready_at: string | null;
  created_at: string;
  updated_at: string | null;
  // Joined at query time.
  restaurant_tables?: Pick<RestaurantTableRow, "table_number"> | null;
  order_items?: OrderItemRow[];
}

export interface OrderItemRow {
  id: string;
  order_id: string;
  menu_item_id: string;
  quantity: number;
  unit_price: number;
  notes: string | null;
  station: string | null;
  // Joined at query time via `menu_items(name, category, image_url)`.
  menu_items?: Pick<MenuItemRow, "name" | "category" | "image_url"> | null;
}

export interface PaymentRow {
  id: string;
  order_id: string;
  amount: number;
  method: string | null;
  status: string;
  created_at: string;
}

export interface NotificationRow {
  id: string;
  user_id: string;
  title: string;
  message: string | null;
  type: NotificationTypeDb;
  is_read: boolean;
  created_at: string;
}

/** Minimal Supabase `Database` generic — enough for typed `.from()` calls. */
export interface Database {
  public: {
    Tables: {
      profiles: { Row: ProfileRow; Insert: Partial<ProfileRow>; Update: Partial<ProfileRow> };
      restaurants: { Row: RestaurantRow; Insert: Partial<RestaurantRow>; Update: Partial<RestaurantRow> };
      restaurant_tables: {
        Row: RestaurantTableRow;
        Insert: Partial<RestaurantTableRow>;
        Update: Partial<RestaurantTableRow>;
      };
      menu_items: { Row: MenuItemRow; Insert: Partial<MenuItemRow>; Update: Partial<MenuItemRow> };
      dish_customizations: {
        Row: DishCustomizationRow;
        Insert: Partial<DishCustomizationRow>;
        Update: Partial<DishCustomizationRow>;
      };
      ingredients: { Row: IngredientRow; Insert: Partial<IngredientRow>; Update: Partial<IngredientRow> };
      menu_item_ingredients: {
        Row: MenuItemIngredientRow;
        Insert: Partial<MenuItemIngredientRow>;
        Update: Partial<MenuItemIngredientRow>;
      };
      inventory: { Row: InventoryRow; Insert: Partial<InventoryRow>; Update: Partial<InventoryRow> };
      queue: { Row: QueueRow; Insert: Partial<QueueRow>; Update: Partial<QueueRow> };
      orders: { Row: OrderRow; Insert: Partial<OrderRow>; Update: Partial<OrderRow> };
      order_items: { Row: OrderItemRow; Insert: Partial<OrderItemRow>; Update: Partial<OrderItemRow> };
      payments: { Row: PaymentRow; Insert: Partial<PaymentRow>; Update: Partial<PaymentRow> };
      notifications: {
        Row: NotificationRow;
        Insert: Partial<NotificationRow>;
        Update: Partial<NotificationRow>;
      };
    };
  };
}
