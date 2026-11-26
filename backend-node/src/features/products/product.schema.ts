import { z } from 'zod';

const sortFields = {
  sortBy: z.enum([
    'id',
    'name',
    'category',
    'price',
    'stock',
    'available',
  ]),
  sortOrder: z.enum(['asc', 'desc']),
};

export const productSearchSchema = z.discriminatedUnion('filterBy', [
  z.strictObject({
    filterBy: z.literal('id'),
    filterValue: z.number(),
    ...sortFields,
  }),
  z.strictObject({
    filterBy: z.literal('name'),
    filterValue: z.string(),
    ...sortFields,
  }),
  z.strictObject({
    filterBy: z.literal('category'),
    filterValue: z.string(),
    ...sortFields,
  }),
  z.strictObject({
    filterBy: z.literal('price'),
    filterValue: z.number(),
    ...sortFields,
  }),
  z.strictObject({
    filterBy: z.literal('stock'),
    filterValue: z.number(),
    ...sortFields,
  }),
  z.strictObject({
    filterBy: z.literal('available'),
    filterValue: z.boolean(),
    ...sortFields,
  }),
]);

export type ProductSearch = z.infer<typeof productSearchSchema>;