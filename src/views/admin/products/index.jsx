import { Boundary, MessageDisplay } from '@/components/common';
import { AppliedFilters } from '@/components/product';
import { useCatalog, useDocumentTitle, useScrollTop } from '@/hooks';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { resetFilter } from '@/redux/actions/filterActions';
import { selectFilter } from '@/selectors/selector';
import { ProductsNavbar } from '../components';
import ProductsTable from '../components/ProductsTable';

const Products = () => {
  useDocumentTitle('Products | Admin');
  useScrollTop();
  const catalog = useCatalog();
  const filter = useSelector((state) => state.filter);
  const dispatch = useDispatch();
  const filteredProducts = selectFilter(catalog, filter);

  return (
    <Boundary>
      <ProductsNavbar productsCount={filteredProducts.length} totalProductsCount={catalog.length} />
      <AppliedFilters />
      {filteredProducts.length > 0 ? (
        <ProductsTable filteredProducts={filteredProducts} />
      ) : (
        <MessageDisplay
          message="No products match"
          action={() => dispatch(resetFilter())}
          buttonLabel="Clear Filters"
        />
      )}
    </Boundary>
  );
};

export default Products;
