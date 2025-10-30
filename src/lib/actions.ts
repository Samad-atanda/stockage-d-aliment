'use server';

import { revalidatePath } from 'next/cache';
import { addItem, deleteItem, getInventory } from '@/lib/data';
import { suggestOptimalStorage } from '@/ai/flows/suggest-optimal-storage';
import { FoodItem } from './types';
import { formSchema } from './schemas';
import { z } from 'zod';

export async function addItemAction(values: z.infer<typeof formSchema>) {
  try {
    const validatedFields = formSchema.safeParse(values);
    if (!validatedFields.success) {
      return { error: 'Invalid fields.' };
    }
    await addItem(validatedFields.data);
    revalidatePath('/');
    revalidatePath('/reports');
    return { success: 'Item added successfully!' };
  } catch (error) {
    return { error: 'Failed to add item.' };
  }
}

export async function deleteItemAction(id: string) {
    try {
        await deleteItem(id);
        revalidatePath('/');
        revalidatePath('/reports');
        return { success: 'Item deleted successfully!' };
    } catch (error) {
        return { error: 'Failed to delete item.' };
    }
}

export async function getStorageSuggestionAction(storageConditions: string) {
    if (!storageConditions) {
        return { error: 'Storage conditions are required.' };
    }

    try {
        const inventory: FoodItem[] = await getInventory();
        const inventoryString = inventory
            .map(item => `${item.name} (Quantity: ${item.quantity}, Expires: ${item.expirationDate.toLocaleDateString()})`)
            .join(', ');

        const result = await suggestOptimalStorage({
            inventory: inventoryString,
            storageConditions: storageConditions,
        });

        return { success: result.storageSuggestions };
    } catch (error) {
        console.error(error);
        return { error: 'Failed to get suggestions from AI.' };
    }
}
