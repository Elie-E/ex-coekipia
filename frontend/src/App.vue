<script setup lang="ts">
import { ref, onMounted } from 'vue';

import { API_URLS, getProducts, searchProducts } from './api';

import type {
  Backend,
  Product,
  ProductKey,
  SortOrder,
} from './types';

const backend = ref<Backend>('node');
const products = ref<Product[]>([]);
const loading = ref(false);
const error = ref('');

const isFiltered = ref(false);

// Search options
const filterBy = ref<ProductKey>('category');
const filterValue = ref('Bivouac');
const sortBy = ref<ProductKey>('price');
const sortOrder = ref<SortOrder>('asc');

// Properties
const fields: ProductKey[] = [
  'id',
  'name',
  'category',
  'price',
  'stock',
  'available',
];

// Load all products
async function loadProducts() {
  loading.value = true;
  error.value = '';
  products.value = [];
  isFiltered.value = false;

  try {
    await delay(1000);   // small delay to test the loading

    products.value = await getProducts(backend.value);
  } catch {
    error.value = 'Unable to load products.';
  } finally {
    loading.value = false;
  }
}

// Convert the input value to the correct type
function getFilterValue(): string | number | boolean {
  if (filterBy.value === 'available') {
    return filterValue.value === 'true';
  }

  if (['id', 'price', 'stock'].includes(filterBy.value)) {
    const number = Number(filterValue.value);

    if (filterValue.value.trim() === '' || !Number.isFinite(number)) {
      throw new Error('Please enter a valid number.');
    }

    return number;
  }

  return filterValue.value;
}

async function search() {
  loading.value = true;
  error.value = '';
  products.value = [];

  try {
    await delay(500);

    products.value = await searchProducts(backend.value, {
      filterBy: filterBy.value,
      filterValue: getFilterValue(),
      sortBy: sortBy.value,
      sortOrder: sortOrder.value,
    });

    isFiltered.value = true;

  } catch (err) {
    error.value = err instanceof Error
      ? err.message
      : 'Search failed.';
  } finally {
    loading.value = false;

  }
}

// Reset the filter value when the property changes
function resetFilterValue() {
  filterValue.value = filterBy.value === 'available'
    ? 'true'
    : '';
}

// Reset the form
function reset() {
  filterBy.value = 'category';
  filterValue.value = 'Bivouac';
  sortBy.value = 'price';
  sortOrder.value = 'asc';

  loadProducts();
}

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Load products when app start
onMounted(loadProducts);
</script>

<template>
  <main>
    <h1>Coekipia functions</h1>

    <fieldset :disabled="loading">
      <section>
        <label>
          Backend

          <select v-model="backend" @change="loadProducts">
            <option value="node">Node.js / Hono</option>
            <option value="java">Java / Spring Boot</option>
          </select>
        </label>

        <small>{{ API_URLS[backend] }}</small>
      </section>

      <!-- Search form -->
      <form @submit.prevent="search">
        <div>
          <label>
            Filter by

            <select v-model="filterBy" @change="resetFilterValue">
              <option
                v-for="field in fields"
                :key="field"
                :value="field"
              >
                {{ field }}
              </option>
            </select>
          </label>

          <label>
            Filter value

            <select v-if="filterBy === 'available'" v-model="filterValue">
              <option value="true">True</option>
              <option value="false">False</option>
            </select>

            <input v-else v-model="filterValue" placeholder="Enter a value"/>
          </label>

          <label>
            Sort by

            <select v-model="sortBy">
              <option
                v-for="field in fields"
                :key="field"
                :value="field"
              >
                {{ field }}
              </option>
            </select>
          </label>

          <label>
            Sort order

            <select v-model="sortOrder">
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </label>
        </div>

        <div>
          <button type="submit">Search</button>

          <button type="button" @click="reset">
            Reset
          </button>
        </div>
      </form>
    </fieldset>

    <!-- Loading and errors -->
    <p v-if="loading">Loading...</p>

    <p v-else-if="error">
      {{ error }}
    </p>

    <!-- Search results -->
    <section v-else>
      <h2>Products ({{ products.length }})</h2>

      <p v-if="!isFiltered">
        No filter or sort selected
      </p>
      <p v-if="products.length === 0">
        No products found.
      </p>

      <div v-else>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Available</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="product in products" :key="product.id">
              <td>{{ product.id }}</td>
              <td>{{ product.name }}</td>
              <td>{{ product.category }}</td>
              <td>{{ product.price }} €</td>
              <td>{{ product.stock }}</td>
              <td>{{ product.available ? 'Yes' : 'No' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </main>
</template>
