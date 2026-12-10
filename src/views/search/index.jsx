import { LoadingOutlined, SearchOutlined } from '@ant-design/icons';
import { MessageDisplay, PageHeader } from '@/components/common';
import { CategoryChips, ProductGrid } from '@/components/product';
import { SHOP } from '@/constants/routes';
import { useDocumentTitle, useScrollTop } from '@/hooks';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useParams } from 'react-router-dom';
import { searchProduct } from '@/redux/actions/productActions';

const Search = () => {
  const { searchKey } = useParams();
  const keyword = decodeURIComponent(searchKey || '');
  const dispatch = useDispatch();
  const history = useHistory();
  const { isLoading, products } = useSelector((state) => ({
    isLoading: state.app.loading,
    products: state.products.searchedProducts.items
  }));

  useDocumentTitle(`Search: ${keyword}`);
  useScrollTop();

  useEffect(() => {
    dispatch(searchProduct(keyword));
  }, [keyword]);

  return (
    <main className="content">
      <PageHeader
        title={`Results for "${keyword}"`}
        subtitle={isLoading ? 'Searching...' : `${products.length} ${products.length === 1 ? 'product' : 'products'} found`}
        crumbs={[{ label: 'Search' }]}
      />
      {isLoading && (
        <div className="message-display"><LoadingOutlined className="message-display-icon" /></div>
      )}
      {!isLoading && products.length > 0 && <ProductGrid products={products} />}
      {!isLoading && products.length === 0 && (
        <>
          <MessageDisplay
            icon={<SearchOutlined />}
            message="No products found"
            description="Check the spelling or browse a category below."
            action={() => history.push(SHOP)}
            buttonLabel="Browse All Products"
          />
          <CategoryChips />
        </>
      )}
    </main>
  );
};

export default Search;
