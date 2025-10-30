'use client';

import * as React from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Pie, PieChart, Cell } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { FoodItem } from '@/lib/types';
import { differenceInDays } from 'date-fns';

export function Charts({ inventory }: { inventory: FoodItem[] }) {
  const storageData = React.useMemo(() => {
    const counts = { Pantry: 0, Refrigerator: 0, Freezer: 0 };
    inventory.forEach(item => {
      if (item.quantity > 0) {
        counts[item.storageLocation] += item.quantity;
      }
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value, fill: `var(--color-${name.toLowerCase()})` }));
  }, [inventory]);

  const expirationData = React.useMemo(() => {
    const counts = { Fresh: 0, 'Expiring Soon': 0, Expired: 0 };
    inventory.forEach(item => {
        if(item.quantity === 0) return;
        const days = differenceInDays(item.expirationDate, new Date());
        if (days < 0) counts.Expired++;
        else if (days <= 7) counts['Expiring Soon']++;
        else counts.Fresh++;
    });
    return Object.entries(counts).map(([name, count]) => ({ name, count }));
  }, [inventory]);

  const storageChartConfig = {
    pantry: { label: 'Pantry', color: 'hsl(var(--chart-1))' },
    refrigerator: { label: 'Refrigerator', color: 'hsl(var(--chart-2))' },
    freezer: { label: 'Freezer', color: 'hsl(var(--chart-3))' },
  };

  const expirationChartConfig = {
    count: { label: 'Item Count' },
    Fresh: { label: 'Fresh', color: 'hsl(var(--chart-2))' },
    'Expiring Soon': { label: 'Expiring Soon', color: 'hsl(var(--chart-4))' },
    Expired: { label: 'Expired', color: 'hsl(var(--destructive))' },
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Items by Storage Location</CardTitle>
          <CardDescription>Distribution of items across different storage areas.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={storageChartConfig} className="mx-auto aspect-square max-h-[300px]">
            <PieChart>
                <ChartTooltip content={<ChartTooltipContent nameKey="value" hideLabel />} />
              <Pie data={storageData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                 {storageData.map((entry) => (
                    <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                ))}
              </Pie>
              <ChartLegend content={<ChartLegendContent nameKey="name" />} />
            </PieChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Expiration Status</CardTitle>
          <CardDescription>Overview of item freshness.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={expirationChartConfig} className="max-h-[300px]">
            <BarChart data={expirationData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid horizontal={false} />
                <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} />
                <XAxis dataKey="count" type="number" hide />
              <ChartTooltip content={<ChartTooltipContent hideLabel />} />
              <Bar dataKey="count" radius={5}>
                {expirationData.map((entry) => (
                    <Cell key={`cell-${entry.name}`} fill={`var(--color-${entry.name.replace(' ', '')})`} />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
