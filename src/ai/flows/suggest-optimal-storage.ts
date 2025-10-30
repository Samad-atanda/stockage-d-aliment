'use server';

/**
 * @fileOverview Recommends optimal storage strategies for food items to minimize waste.
 *
 * - suggestOptimalStorage - A function that suggests optimal storage strategies.
 * - OptimalStorageInput - The input type for the suggestOptimalStorage function.
 * - OptimalStorageOutput - The return type for the suggestOptimalStorage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimalStorageInputSchema = z.object({
  inventory: z
    .string()
    .describe('A description of the current food inventory, including item names, quantities, and expiration dates.'),
  storageConditions: z
    .string()
    .describe('A description of the current storage conditions, including temperature, humidity, and available space.'),
});
export type OptimalStorageInput = z.infer<typeof OptimalStorageInputSchema>;

const OptimalStorageOutputSchema = z.object({
  storageSuggestions: z
    .string()
    .describe('Specific suggestions on how to optimally store the food items to minimize waste and maximize freshness.'),
});
export type OptimalStorageOutput = z.infer<typeof OptimalStorageOutputSchema>;

export async function suggestOptimalStorage(input: OptimalStorageInput): Promise<OptimalStorageOutput> {
  return suggestOptimalStorageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestOptimalStoragePrompt',
  input: {schema: OptimalStorageInputSchema},
  output: {schema: OptimalStorageOutputSchema},
  prompt: `You are an expert in food storage and preservation. Given the current food inventory and storage conditions, provide specific suggestions on how to optimally store the food items to minimize waste and maximize freshness.

Current Inventory: {{{inventory}}}
Storage Conditions: {{{storageConditions}}}

Optimal Storage Suggestions:`,
});

const suggestOptimalStorageFlow = ai.defineFlow(
  {
    name: 'suggestOptimalStorageFlow',
    inputSchema: OptimalStorageInputSchema,
    outputSchema: OptimalStorageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
