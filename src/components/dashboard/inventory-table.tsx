'use client';

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
  } from "@/components/ui/alert-dialog"
import { FoodItem } from '@/lib/types';
import { cn } from '@/lib/utils';
import { differenceInDays, format } from 'date-fns';
import { MoreHorizontal, Refrigerator, Snowflake, Trash2, Warehouse } from 'lucide-react';
import { deleteItemAction } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

const getStatus = (expirationDate: Date, quantity: number) => {
  if (quantity === 0) return { label: 'Out of Stock', variant: 'secondary' as const, className: 'bg-gray-200 text-gray-800' };
  const days = differenceInDays(expirationDate, new Date());
  if (days < 0) return { label: 'Expired', variant: 'destructive' as const, className: '' };
  if (days <= 7) return { label: 'Expiring Soon', variant: 'default' as const, className: 'bg-accent text-accent-foreground hover:bg-accent/80' };
  return { label: 'Fresh', variant: 'default' as const, className: 'bg-primary/20 text-primary-foreground' };
};

const storageIcons = {
  Pantry: <Warehouse className="h-4 w-4" />,
  Refrigerator: <Refrigerator className="h-4 w-4" />,
  Freezer: <Snowflake className="h-4 w-4" />,
};

export function InventoryTable({ inventory }: { inventory: FoodItem[] }) {
    const { toast } = useToast();
    const [isAlertOpen, setIsAlertOpen] = React.useState(false);
    const [selectedItemId, setSelectedItemId] = React.useState<string | null>(null);

    const handleDelete = async () => {
        if (!selectedItemId) return;

        const result = await deleteItemAction(selectedItemId);
        if (result.success) {
            toast({
                title: 'Success',
                description: result.success,
            });
        } else {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: result.error,
            });
        }
        setIsAlertOpen(false);
        setSelectedItemId(null);
    };

    const openDeleteDialog = (id: string) => {
        setSelectedItemId(id);
        setIsAlertOpen(true);
    }

  return (
    <>
      <div className="rounded-lg border shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-center">Quantity</TableHead>
              <TableHead>Storage</TableHead>
              <TableHead>Expiration Date</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventory.length > 0 ? (
              inventory.map(item => {
                const status = getStatus(item.expirationDate, item.quantity);
                return (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>
                      <Badge variant={status.variant} className={cn(status.className)}>
                        {status.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">{item.quantity}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {storageIcons[item.storageLocation]}
                        {item.storageLocation}
                      </div>
                    </TableCell>
                    <TableCell>{format(item.expirationDate, 'MMM d, yyyy')}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onSelect={() => openDeleteDialog(item.id)} className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  No items in inventory. Add one to get started!
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

       <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the item
              from your inventory.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setSelectedItemId(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className={buttonVariants({ variant: "destructive" })}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
