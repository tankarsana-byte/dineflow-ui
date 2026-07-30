import { PageHeader } from "@/components/dashboard/page-header";
import { RecentOrders } from "@/components/dashboard/recent-orders";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Orders" description="Every order placed today, live from the floor.">
        <Button size="sm">
          <Plus className="h-4 w-4" />
          New order
        </Button>
      </PageHeader>
      <RecentOrders />
    </div>
  );
}
