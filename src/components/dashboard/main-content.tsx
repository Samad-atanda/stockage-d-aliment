'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { StatCards } from '@/components/dashboard/stat-cards';
import { InventoryTable } from '@/components/dashboard/inventory-table';
import { AddItemDialog } from '@/components/dashboard/add-item-dialog';
import type { FoodItem } from '@/lib/types';
import { PlusCircle } from 'lucide-react';

export function DashboardContent({ inventory }: { inventory: FoodItem[] }) {
  const [isAddDialogOpen, setIsAddDialogOpen] = React.useState(false);

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold md:text-2xl">Dashboard</h1>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Item
        </Button>
      </div>
      <StatCards inventory={inventory} />
      <InventoryTable inventory={inventory} />
      <AddItemDialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen} />
    </>
  );
}
