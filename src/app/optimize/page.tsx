import { AppShell } from '@/components/layout/app-shell';
import { OptimizerCard } from '@/components/optimize/optimizer-card';
import { BrainCircuit } from 'lucide-react';

export default function OptimizePage() {
  return (
    <AppShell>
      <div className="flex items-center gap-4">
        <BrainCircuit className="h-8 w-8 text-primary" />
        <h1 className="text-lg font-semibold md:text-2xl">Storage Optimizer</h1>
      </div>
      <OptimizerCard />
    </AppShell>
  );
}
