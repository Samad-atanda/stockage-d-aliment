import { AppShell } from '@/components/layout/app-shell';
import { Charts } from '@/components/reports/charts';
import { getInventory } from '@/lib/data';
import type { FoodItem } from '@/lib/types';

export default async function ReportsPage() {
  const inventory: FoodItem[] = await getInventory();

  return (
    <AppShell>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Reports</h1>
      </div>
      <Charts inventory={inventory} />
    </AppShell>
  );
}
