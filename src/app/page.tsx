import { AppShell } from '@/components/layout/app-shell';
import { getInventory } from '@/lib/data';
import { DashboardContent } from '@/components/dashboard/main-content';
import type { FoodItem } from '@/lib/types';

export default async function DashboardPage() {
  const inventory: FoodItem[] = await getInventory();

  return (
    <AppShell>
      <DashboardContent inventory={inventory} />
    </AppShell>
  );
}
