export const matchesKeyword = (product, keyword) => {
  const key = (keyword || '').trim().toLowerCase();
  if (!key) return true;

  return [product.name, product.brand, product.description, product.category, product.subtitle]
    .some((field) => field?.toLowerCase().includes(key))
    || !!product.keywords?.some((k) => k.toLowerCase().includes(key));
};

const sorters = {
  'name-asc': (a, b) => a.name.localeCompare(b.name),
  'name-desc': (a, b) => b.name.localeCompare(a.name),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  newest: (a, b) => (b.dateAdded || 0) - (a.dateAdded || 0)
};

export const SORT_OPTIONS = [
  { value: '', label: 'Featured' },
  { value: 'newest', label: 'Newest first' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
  { value: 'name-desc', label: 'Name: Z to A' }
];

export const selectFilter = (products, filter) => {
  if (!products || products.length === 0) return [];

  const filtered = products.filter((product) => {
    const isInRange = filter.maxPrice
      ? (product.price >= filter.minPrice && product.price <= filter.maxPrice)
      : true;
    const matchBrand = !filter.brand
      || product.brand?.toLowerCase() === filter.brand.toLowerCase();

    return matchesKeyword(product, filter.keyword) && matchBrand && isInRange;
  });

  const sorter = sorters[filter.sortBy];
  return sorter ? [...filtered].sort(sorter) : filtered;
};

export const selectBrands = (products) => [...new Set(
  (products || []).map((p) => p.brand).filter(Boolean)
)].sort();

export const selectMax = (products) => (products && products.length
  ? Math.floor(Math.max(...products.map((p) => p.price)))
  : 0);

export const selectMin = (products) => (products && products.length
  ? Math.floor(Math.min(...products.map((p) => p.price)))
  : 0);
