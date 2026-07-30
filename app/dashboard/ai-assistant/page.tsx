import { PageHeader } from "@/components/dashboard/page-header";
import { AiAssistantPanel } from "@/components/dashboard/ai-assistant-panel";
import { RestaurantHealthScore } from "@/components/dashboard/restaurant-health-score";
import { SmartTableOptimizer } from "@/components/dashboard/smart-table-optimizer";
import { FoodEtaPrediction } from "@/components/dashboard/food-eta-prediction";
import { InventoryPrediction } from "@/components/dashboard/inventory-prediction";
import { Badge } from "@/components/ui/badge";

export default function AiAssistantPage() {
  return (
    <div>
      <PageHeader
        title="AI Assistant"
        description="Predictive intelligence across kitchen, tables, and inventory."
      >
        <Badge variant="secondary" className="text-xs">
          Preview
        </Badge>
      </PageHeader>

      <div className="space-y-6">
        <AiAssistantPanel />

        <RestaurantHealthScore />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <SmartTableOptimizer />
          <FoodEtaPrediction />
          <InventoryPrediction />
        </div>
      </div>
    </div>
  );
}
