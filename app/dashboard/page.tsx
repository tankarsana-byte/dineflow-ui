import { PageHeader } from "@/components/dashboard/page-header";
import { StatsGrid } from "@/components/dashboard/stats-grid";
import { SalesChart } from "@/components/dashboard/sales-chart";
import { PopularDishes } from "@/components/dashboard/popular-dishes";
import { KitchenStatus } from "@/components/dashboard/kitchen-status";
import { InventoryAlerts } from "@/components/dashboard/inventory-alerts";
import { RecentOrders } from "@/components/dashboard/recent-orders";
import { TableStatusGrid } from "@/components/dashboard/table-status-grid";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Good afternoon, Ritika 👋"
        description="Here's what's happening across your restaurant right now."
      >
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4" />
          Export report
        </Button>
      </PageHeader>

      <StatsGrid />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <SalesChart />
        </div>
        <PopularDishes />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <KitchenStatus />
        <InventoryAlerts />
      </div>

      <RecentOrders />

      <TableStatusGrid limit={18} />
    </div>
  );
}
