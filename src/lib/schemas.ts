'use client';

import { z } from 'zod';

export const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  quantity: z.coerce.number().int().min(0, { message: 'Quantity must be a non-negative number.' }),
  expirationDate: z.coerce.date({required_error: "Expiration date is required."}),
  storageLocation: z.enum(['Pantry', 'Refrigerator', 'Freezer'], {required_error: "Storage location is required."}),
});
