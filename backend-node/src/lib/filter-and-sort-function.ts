export function filterAndSort<T, K extends keyof T>(
  items: T[],
  filterBy: K,
  filterValue: T[K],
  sortBy: keyof T,
  sortOrder: 'asc' | 'desc' = 'asc',
): T[] {
  return items
    .filter(item => item[filterBy] === filterValue)
    .sort((a, b) => {
      if (a[sortBy] === b[sortBy]) return 0;

      const comparison = a[sortBy] > b[sortBy] ? 1 : -1;

      return sortOrder === 'asc' ? comparison : -comparison;
    });
}