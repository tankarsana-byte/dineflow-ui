import { PageHeader } from "@/components/dashboard/page-header";
import { SalesChart } from "@/components/dashboard/sales-chart";
import { PopularDishes } from "@/components/dashboard/popular-dishes";
import { RestaurantHealthScore } from "@/components/dashboard/restaurant-health-score";
import { StatsGrid } from "@/components/dashboard/stats-grid";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Analytics" description="Deep dive into revenue, orders, and restaurant performance." />
      <StatsGrid />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <SalesChart />
        </div>
        <PopularDishes />
      </div>
      <RestaurantHealthScore />
    </div>
  );
}
