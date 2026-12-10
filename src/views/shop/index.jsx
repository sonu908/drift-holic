import { FilterOutlined } from '@ant-design/icons';
import { FiltersToggle, MessageDisplay, PageHeader } from '@/components/common';
import { AppliedFilters, CategoryChips, ProductGrid } from '@/components/product';
import { getCategory } from '@/constants/categories';
import { SHOP } from '@/constants/routes';
import { useCatalog, useDocumentTitle, useScrollTop } from '@/hooks';
import React, { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Redirect, useParams } from 'react-router-dom';
import { applyFilter, resetFilter } from '@/redux/actions/filterActions';
import { selectFilter, SORT_OPTIONS } from '@/selectors/selector';

// Serves both /shop and /category/:slug.
const Shop = () => {
  const { slug } = useParams();
  const category = slug ? getCategory(slug) : null;
  const catalog = useCatalog();
  const filter = useSelector((state) => state.filter);
  const dispatch = useDispatch();

  useDocumentTitle(category ? category.name : 'Shop All');
  useScrollTop();

  const products = useMemo(() => selectFilter(
    category ? catalog.filter((p) => p.category === category.slug) : catalog,
    filter
  ), [catalog, filter, category]);

  if (slug && !category) return <Redirect to={SHOP} />;

  return (
    <main className="content">
      <PageHeader
        title={category ? category.name : 'Shop All'}
        subtitle={category
          ? `Explore our range of ${category.name.toLowerCase()}.`
          : 'RC cars, crawlers, buggies, trucks, parts and power, all in one place.'}
        image={category?.image}
        crumbs={category ? [{ label: 'Shop', to: SHOP }, { label: category.name }] : [{ label: 'Shop' }]}
      />
      <CategoryChips active={category?.slug} />
      <div className="shop-toolbar">
        <span className="shop-count">
          {`${products.length} ${products.length === 1 ? 'product' : 'products'}`}
        </span>
        <div className="shop-toolbar-actions">
          <FiltersToggle>
            {({ onClick }) => (
              <button className="button button-small button-outline" onClick={onClick} type="button">
                <FilterOutlined />
                Filters
              </button>
            )}
          </FiltersToggle>
          <label className="sort-select" htmlFor="sort-by">
            <span className="sr-only">Sort by</span>
            <select
              id="sort-by"
              value={filter.sortBy}
              onChange={(e) => dispatch(applyFilter({ sortBy: e.target.value }))}
            >
              {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
        </div>
      </div>
      <AppliedFilters />
      {products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <MessageDisplay
          message="No products match your filters"
          description="Try a different category or clear your filters."
          action={() => dispatch(resetFilter())}
          buttonLabel="Clear Filters"
        />
      )}
    </main>
  );
};

export default Shop;
