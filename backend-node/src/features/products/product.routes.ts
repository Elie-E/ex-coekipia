import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';

import { products } from './product.data.js';
import { productSearchSchema } from './product.schema.js';
import { filterAndSort } from '../../lib/filter-and-sort-function.js';

export const productRoutes = new Hono();

productRoutes.get('/', (c) => {
  return c.json(products);
});

// productRoutes.post(
//   '/search',
//   zValidator('json', productSearchSchema, (result, c) => {
//     if (!result.success) {
//       return c.json({
//         error: 'Invalid search criteria',
//       }, 400);
//     }
//   }),
//   (c) => {
//     const options = c.req.valid('json');

//     const result = filterAndSort(products, options);

//     return c.json(result);
//   },
// );