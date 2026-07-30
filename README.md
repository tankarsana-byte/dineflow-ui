# DineFlow AI — Smart Restaurant Management Dashboard

A production-ready **Next.js 15 + TypeScript + Tailwind CSS + shadcn/ui** dashboard for a restaurant operating system. Built with a Stripe/Vercel/Linear-grade visual bar: soft shadows, rounded cards, calm data density, and a green/orange/sky brand palette.

## Tech Stack

- **Next.js 15** (App Router, Server + Client Components)
- **TypeScript** (strict mode)
- **Tailwind CSS** with a custom design-token theme
- **shadcn/ui**-style primitives built on Radix UI
- **Lucide React** icons
- **Recharts** for the revenue/orders chart
- **Framer Motion** for entrance and hover micro-interactions
- **next-themes** for light/dark mode

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects straight to `/dashboard`.

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint     # eslint
```

## Project Structure

```
member-c-dashboard-ui/
├── app/
│   ├── layout.tsx                 # Root layout + ThemeProvider
│   ├── page.tsx                   # Redirects to /dashboard
│   ├── globals.css                # Design tokens (light + dark)
│   └── dashboard/
│       ├── layout.tsx             # Sidebar + Header shell
│       ├── loading.tsx            # Route-level loading state
│       ├── page.tsx               # Main dashboard
│       ├── kitchen/page.tsx       # Kitchen ticket board
│       ├── orders/page.tsx        # Orders table
│       ├── menu/page.tsx          # Menu / dish grid
│       ├── inventory/page.tsx     # Inventory table + alerts
│       ├── tables/page.tsx        # Full table status grid
│       ├── analytics/page.tsx     # Sales analytics
│       ├── ai-assistant/page.tsx  # AI feature placeholders
│       └── settings/page.tsx      # Profile / notifications / team
├── components/
│   ├── ui/                        # shadcn/ui primitives (button, card, table, ...)
│   └── dashboard/                 # Feature components (StatCard, SalesChart, ...)
├── lib/
│   ├── data/                      # Typed mock data ("the database")
│   ├── mock-api.ts                # ⭐ Single API layer — swap this for Supabase
│   ├── constants.ts                # Nav items, status style maps
│   └── utils.ts                   # cn(), formatters
├── hooks/
│   ├── use-dashboard-data.ts      # Generic async fetch hook (loading/error/data)
│   └── use-mobile.ts
├── types/
│   └── index.ts                   # All shared TypeScript interfaces
└── public/
```

## Design System

| Token | Value |
|---|---|
| Primary | `#16A34A` (green) |
| Secondary | `#F97316` (orange) |
| Accent | `#0EA5E9` (sky) |
| Background | `#F8FAFC` |
| Cards | White / `card` token, `rounded-2xl`, soft shadow |

Colors are defined as CSS variables in `app/globals.css` (light + `.dark` block) and mapped into Tailwind via `tailwind.config.ts`, so every color, radius, and shadow used across components comes from one token source.

## Mock Data → Real Backend

Every widget reads data through **one file**: `lib/mock-api.ts`. Each exported function currently returns static data from `lib/data/*.ts` wrapped in a consistent `ApiResponse<T>` shape after an artificial delay (to exercise loading states).

To connect Supabase (or any backend) later:

1. Keep the function signatures and `ApiResponse<T>` return shape in `lib/mock-api.ts` exactly as they are.
2. Replace the body of each function with a real query (e.g. `supabase.from('orders').select()`).
3. No component, hook, or page needs to change — they all consume `ApiResponse<T>` via `useAsyncData()`.

```ts
// Before
export async function fetchRecentOrders(): Promise<ApiResponse<Order[]>> {
  await sleep(MOCK_API_DELAY_MS);
  return ok(recentOrdersData);
}

// After (example)
export async function fetchRecentOrders(): Promise<ApiResponse<Order[]>> {
  const { data, error } = await supabase.from("orders").select("*").order("placed_at", { ascending: false });
  if (error) return { data: [], success: false, error: error.message, timestamp: new Date().toISOString() };
  return { data, success: true, error: null, timestamp: new Date().toISOString() };
}
```

## Features

- **Dashboard**: 6 animated stat cards, weekly revenue/orders chart, popular dishes, kitchen status, inventory alerts, recent orders table, table status grid
- **Kitchen**: live ticket board across pending/cooking/ready/delayed with progress bars
- **Orders**: full order log with status badges and ETA
- **Menu**: dish catalog with sales performance
- **Inventory**: stock table with healthy/low/critical levels
- **Tables**: full 36-table floor plan with section grouping and color-coded status
- **Analytics**: deeper revenue/order breakdowns
- **AI Assistant** *(UI only, no backend)*: chat panel, restaurant health score, smart table optimizer, food ETA prediction, inventory forecast
- **Settings**: restaurant profile, notification preferences, team management

Every data-driven widget ships with a matching **skeleton loader** (`components/dashboard/skeletons.tsx`), an **empty state**, and an **error state with retry**, so the UI degrades gracefully at every stage of the fetch lifecycle.

## Notes

- Font stack uses system fonts (`-apple-system`, `Segoe UI`, etc.) so the project builds with zero external network calls. Swap in `next/font/google` for Inter if you want a webfont and have network access at build time.
- Dark mode is powered by `next-themes` with the `class` strategy — toggle via the sun/moon icon in the header.
- The AI Assistant page is explicitly a UI preview: no model is wired up, and the chat input intentionally does not send anywhere yet.
