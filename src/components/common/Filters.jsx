import { useCatalog } from '@/hooks';
import PropType from 'prop-types';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { applyFilter, resetFilter } from '@/redux/actions/filterActions';
import { selectBrands, selectMax, selectMin } from '@/selectors/selector';
import PriceRange from './PriceRange';

const Filters = ({ closeModal }) => {
  const filter = useSelector((state) => state.filter);
  const products = useCatalog();
  const [field, setField] = useState({
    brand: filter.brand,
    minPrice: filter.minPrice,
    maxPrice: filter.maxPrice
  });
  const dispatch = useDispatch();

  const max = selectMax(products);
  const min = selectMin(products);
  const brands = selectBrands(products);

  const onApplyFilter = () => {
    if (field.maxPrice && field.minPrice > field.maxPrice) return;

    dispatch(applyFilter(field));
    closeModal();
  };

  const onResetFilter = () => {
    dispatch(applyFilter({ brand: '', minPrice: 0, maxPrice: 0 }));
    closeModal();
  };

  return (
    <div className="filters">
      <h3 className="filters-title">Filter Products</h3>
      <div className="filters-field">
        <label className="label-input" htmlFor="filter-brand">Brand</label>
        <select
          id="filter-brand"
          className="filters-brand"
          value={field.brand}
          onChange={(e) => setField({ ...field, brand: e.target.value })}
        >
          <option value="">All Brands</option>
          {brands.map((brand) => <option key={brand} value={brand}>{brand}</option>)}
        </select>
      </div>
      <div className="filters-field">
        <span className="label-input">Price Range (₹)</span>
        {max > min ? (
          <PriceRange
            min={min}
            max={max}
            initMin={field.minPrice}
            initMax={field.maxPrice}
            onPriceChange={(minPrice, maxPrice) => setField({ ...field, minPrice, maxPrice })}
            productsCount={products.length}
          />
        ) : (
          <p className="text-subtle">Not enough products to filter by price.</p>
        )}
      </div>
      <div className="filters-action">
        <button className="button button-outline" onClick={onResetFilter} type="button">
          Reset
        </button>
        <button className="button" onClick={onApplyFilter} type="button">
          Apply Filters
        </button>
      </div>
    </div>
  );
};

Filters.propTypes = {
  closeModal: PropType.func.isRequired
};

export default Filters;
