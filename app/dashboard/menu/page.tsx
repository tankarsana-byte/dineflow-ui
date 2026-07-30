import { PageHeader } from "@/components/dashboard/page-header";
import { MenuGrid } from "@/components/dashboard/menu-grid";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function MenuPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Menu" description="Manage dishes, pricing, and categories.">
        <Button size="sm">
          <Plus className="h-4 w-4" />
          Add dish
        </Button>
      </PageHeader>
      <MenuGrid />
    </div>
  );
}
