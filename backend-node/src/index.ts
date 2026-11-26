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
  return c.json({ message: 'API' });
});

// register products routes
app.route('/api/products', productRoutes);

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
