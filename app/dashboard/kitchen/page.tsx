import { PageHeader } from "@/components/dashboard/page-header";
import { KitchenStatus } from "@/components/dashboard/kitchen-status";
import { KitchenBoard } from "@/components/dashboard/kitchen-board";

export default function KitchenPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Kitchen"
        description="Track every ticket from pending to ready in real time."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <KitchenStatus />
        </div>
        <div className="lg:col-span-2">
          <KitchenBoard />
        </div>
      </div>
    </div>
  );
}
