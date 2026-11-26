export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  available: boolean;
}

// backends
export type Backend = 'node' | 'java';

export type ProductKey = keyof Product;

export type SortOrder = 'asc' | 'desc';

export interface SearchOptions {
  filterBy: ProductKey;
  filterValue: string | number | boolean;
  sortBy: ProductKey;
  sortOrder: SortOrder;
}