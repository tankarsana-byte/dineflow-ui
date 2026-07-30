import { PageHeader } from "@/components/dashboard/page-header";
import { TableStatusGrid } from "@/components/dashboard/table-status-grid";

export default function TablesPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Tables" description="Full floor layout across every section." />
      <TableStatusGrid />
    </div>
  );
}
