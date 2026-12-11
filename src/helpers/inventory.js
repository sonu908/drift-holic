import { LOW_STOCK_THRESHOLD } from '@/constants/site';

// Stock is the product's maxQuantity (units available to sell).
export const getStockLevel = (stock) => {
  if (!stock || stock <= 0) return 'out';
  if (stock <= LOW_STOCK_THRESHOLD) return 'low';
  return 'in';
};

export const STOCK_LABELS = {
  in: 'In stock',
  low: 'Low stock',
  out: 'Out of stock'
};

export const summarizeInventory = (products) => products.reduce((acc, product) => {
  const level = getStockLevel(product.maxQuantity);
  acc.totalProducts += 1;
  acc.unitsInStock += Math.max(product.maxQuantity || 0, 0);
  if (level === 'low') acc.lowStock += 1;
  if (level === 'out') acc.outOfStock += 1;
  return acc;
}, {
  totalProducts: 0, unitsInStock: 0, lowStock: 0, outOfStock: 0
});

// Low and out-of-stock products, emptiest first.
export const getStockAlerts = (products) => products
  .filter((product) => getStockLevel(product.maxQuantity) !== 'in')
  .sort((a, b) => (a.maxQuantity || 0) - (b.maxQuantity || 0));
