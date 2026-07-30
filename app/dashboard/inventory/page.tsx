import { PageHeader } from "@/components/dashboard/page-header";
import { InventoryAlerts } from "@/components/dashboard/inventory-alerts";
import { InventoryTable } from "@/components/dashboard/inventory-table";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function InventoryPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Inventory" description="Monitor stock levels and reorder before you run out.">
        <Button size="sm">
          <Plus className="h-4 w-4" />
          Add item
        </Button>
      </PageHeader>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <InventoryTable />
        </div>
        <InventoryAlerts />
      </div>
    </div>
  );
}
