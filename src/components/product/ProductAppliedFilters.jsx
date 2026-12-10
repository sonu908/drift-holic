import { CloseOutlined } from '@ant-design/icons';
import { displayMoney } from '@/helpers/utils';
import React from 'react';
import { shallowEqual, useDispatch, useSelector } from 'react-redux';
import { applyFilter, resetFilter } from '@/redux/actions/filterActions';
import { SORT_OPTIONS } from '@/selectors/selector';

const ProductAppliedFilters = () => {
  const filter = useSelector((state) => state.filter, shallowEqual);
  const dispatch = useDispatch();

  const pills = [
    filter.keyword && { key: 'keyword', label: `"${filter.keyword}"`, clear: { keyword: '' } },
    filter.brand && { key: 'brand', label: filter.brand, clear: { brand: '' } },
    (!!filter.minPrice || !!filter.maxPrice) && {
      key: 'price',
      label: `${displayMoney(filter.minPrice)} – ${displayMoney(filter.maxPrice)}`,
      clear: { minPrice: 0, maxPrice: 0 }
    },
    filter.sortBy && {
      key: 'sort',
      label: SORT_OPTIONS.find((o) => o.value === filter.sortBy)?.label,
      clear: { sortBy: '' }
    }
  ].filter(Boolean);

  if (pills.length === 0) return null;

  return (
    <div className="applied-filters">
      {pills.map((pill) => (
        <button
          aria-label={`Remove filter ${pill.label}`}
          className="pill"
          key={pill.key}
          onClick={() => dispatch(applyFilter(pill.clear))}
          type="button"
        >
          {pill.label}
          <CloseOutlined />
        </button>
      ))}
      <button className="button-link" onClick={() => dispatch(resetFilter())} type="button">
        Clear all
      </button>
    </div>
  );
};

export default ProductAppliedFilters;
