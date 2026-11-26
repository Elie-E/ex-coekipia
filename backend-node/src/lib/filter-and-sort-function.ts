// Sorting order
export type SortOrder = 'asc' | 'desc';

// T the type of the objects in the array
// K must be one of T's properties
export type Options<T, K extends keyof T> = {
  filterBy: K;             // Property to filter by
  filterValue: T[K];       // Value matching the property's type
  sortBy: keyof T;         // Property to sort by
  sortOrder: SortOrder;    // Ascending or descending 
};

// Generic function 
export function filterAndSort<T, K extends keyof T>(
  items: T[],
  options: Options<T, K>,
): T[] {
  const { filterBy, filterValue, sortBy, sortOrder } = options;

  return items
    // filter
    .filter(item => item[filterBy] === filterValue)

    // Sort 
    .sort((a, b) => {
      const comparison =
        a[sortBy] > b[sortBy] ? 1 :
        a[sortBy] < b[sortBy] ? -1 : 0;

      // Reverse the comparison for descending order
      return sortOrder === 'asc' ? comparison : -comparison;
    });
}

// Old attempt:

// export function filterAndSort<T, K extends keyof T>(
//   items: T[],
//   filterBy: K,
//   filterValue: T[K],
//   sortBy: keyof T,
//   sortOrder: 'asc' | 'desc' = 'asc',
// ): T[] {
//   return items
//     .filter(item => item[filterBy] === filterValue)
//     .sort((a, b) => {
//       if (a[sortBy] === b[sortBy]) return 0;

//       const comparison = a[sortBy] > b[sortBy] ? 1 : -1;

//       return sortOrder === 'asc' ? comparison : -comparison;
//     });
// }