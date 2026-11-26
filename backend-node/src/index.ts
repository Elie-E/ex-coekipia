import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { productRoutes } from './features/products/product.routes.js';
import { filterAndSort } from './lib/filter-and-sort-function.js';
import { products } from './features/products/product.data.js';


const app = new Hono()

app.use('/api/*', cors());

app.get('/health', (c) => {
  return c.json({ status: 'ok' });
});

app.get('/', (c) => {
  return c.json(products);
});

app.get('/products', (c) => {
  const results = filterAndSort(
    products,
    'category',
    'Bivouac',
    'price',
    'asc',
  );

  return c.json(results);
});


serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
