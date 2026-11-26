import type { Backend, Product, SearchOptions } from './types';

export const API_URLS = {
  node: 'http://localhost:3000',
  java: 'http://localhost:8080',
};

// Get all products
export async function getProducts(backend: Backend): Promise<Product[]> {
  const response = await fetch(
    `${API_URLS[backend]}/api/products`
  );

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  return response.json();
}

// Filter and sort products
export async function searchProducts(
  backend: Backend,
  options: SearchOptions,
): Promise<Product[]> {
  const response = await fetch(
    `${API_URLS[backend]}/api/products/search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(options),
    }
  );

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  return response.json();
}