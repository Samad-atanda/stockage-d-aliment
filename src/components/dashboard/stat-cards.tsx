'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FoodItem } from '@/lib/types';
import { differenceInDays } from 'date-fns';
import { Package, AlertTriangle, Archive } from 'lucide-react';

export function StatCards({ inventory }: { inventory: FoodItem[] }) {
  const totalItems = inventory.reduce((sum, item) => sum + item.quantity, 0);

  const expiringSoonCount = inventory.filter(item => {
    const daysUntilExpiration = differenceInDays(item.expirationDate, new Date());
    return daysUntilExpiration >= 0 && daysUntilExpiration <= 7 && item.quantity > 0;
  }).length;

  const outOfStockCount = inventory.filter(item => item.quantity === 0).length;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Items</CardTitle>
          <Package className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalItems}</div>
          <p className="text-xs text-muted-foreground">{inventory.length} unique products</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
          <AlertTriangle className="h-4 w-4 text-accent-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{expiringSoonCount}</div>
          <p className="text-xs text-muted-foreground">Items expiring in the next 7 days</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
          <Archive className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{outOfStockCount}</div>
          <p className="text-xs text-muted-foreground">Items with zero quantity</p>
        </CardContent>
      </Card>
    </div>
  );
}
