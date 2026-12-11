import { Boundary, MessageDisplay } from '@/components/common';
import { getStockLevel } from '@/helpers/inventory';
import { useCatalog, useDocumentTitle, useScrollTop } from '@/hooks';
import React, { useMemo, useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { matchesKeyword } from '@/selectors/selector';
import { ProductsNavbar, ProductsTable, StockAlerts } from '../components';

const STOCK_FILTERS = ['all', 'in', 'low', 'out'];

// Inventory: search, filter by category and stock level, quick price/stock edits.
const Products = () => {
  useDocumentTitle('Inventory | Admin');
  useScrollTop();
  const catalog = useCatalog();
  const history = useHistory();
  const { search } = useLocation();
  const stockParam = new URLSearchParams(search).get('stock');
  const stockFilter = STOCK_FILTERS.includes(stockParam) ? stockParam : 'all';
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('');

  const setStockFilter = (value) => history.replace({ search: value === 'all' ? '' : `?stock=${value}` });

  const counts = useMemo(() => catalog.reduce((acc, product) => {
    acc[getStockLevel(product.maxQuantity)] += 1;
    return acc;
  }, { in: 0, low: 0, out: 0 }), [catalog]);

  const filtered = catalog.filter((product) => (
    (!keyword || matchesKeyword(product, keyword))
    && (!category || product.category === category)
    && (stockFilter === 'all' || getStockLevel(product.maxQuantity) === stockFilter)
  ));

  const resetFilters = () => {
    setKeyword('');
    setCategory('');
    setStockFilter('all');
  };

  return (
    <Boundary>
      <ProductsNavbar
        category={category}
        counts={{ all: catalog.length, ...counts }}
        keyword={keyword}
        onCategoryChange={setCategory}
        onKeywordChange={setKeyword}
        onStockChange={setStockFilter}
        productsCount={filtered.length}
        stockFilter={stockFilter}
        totalProductsCount={catalog.length}
      />
      <StockAlerts products={catalog} limit={3} />
      {filtered.length > 0 ? (
        <ProductsTable filteredProducts={filtered} />
      ) : (
        <MessageDisplay
          message={catalog.length ? 'No products match these filters' : 'No products yet'}
          action={catalog.length ? resetFilters : undefined}
          buttonLabel="Clear Filters"
        />
      )}
    </Boundary>
  );
};

export default Products;
