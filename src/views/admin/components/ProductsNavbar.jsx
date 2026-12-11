import { PlusOutlined, SearchOutlined } from '@ant-design/icons';
import categories from '@/constants/categories';
import { ADD_PRODUCT } from '@/constants/routes';
import PropType from 'prop-types';
import React from 'react';
import { Link } from 'react-router-dom';

const STOCK_TABS = [
  { value: 'all', label: 'All' },
  { value: 'in', label: 'In stock' },
  { value: 'low', label: 'Low' },
  { value: 'out', label: 'Out' }
];

const ProductsNavbar = ({
  productsCount, totalProductsCount, keyword, onKeywordChange,
  category, onCategoryChange, stockFilter, onStockChange, counts
}) => (
  <div className="inventory-toolbar">
    <div className="admin-toolbar">
      <h1 className="admin-title">
        Inventory
        <span>{`${productsCount} / ${totalProductsCount}`}</span>
      </h1>
      <Link className="button button-small" to={ADD_PRODUCT}>
        <PlusOutlined />
        Add Product
      </Link>
    </div>
    <div className="inventory-filters">
      <label className="inventory-search" htmlFor="inventory-search">
        <SearchOutlined />
        <span className="sr-only">Search products</span>
        <input
          id="inventory-search"
          className="input-form"
          onChange={(e) => onKeywordChange(e.target.value)}
          placeholder="Search name, brand or keyword"
          type="search"
          value={keyword}
        />
      </label>
      <label className="sr-only" htmlFor="inventory-category">Category</label>
      <select id="inventory-category" onChange={(e) => onCategoryChange(e.target.value)} value={category}>
        <option value="">All categories</option>
        {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
      </select>
      <div className="inventory-tabs" role="group" aria-label="Filter by stock">
        {STOCK_TABS.map((tab) => (
          <button
            aria-pressed={stockFilter === tab.value}
            className={`inventory-tab ${stockFilter === tab.value ? 'is-active' : ''} is-${tab.value}`}
            key={tab.value}
            onClick={() => onStockChange(tab.value)}
            type="button"
          >
            {tab.label}
            <span>{counts[tab.value]}</span>
          </button>
        ))}
      </div>
    </div>
  </div>
);

ProductsNavbar.propTypes = {
  productsCount: PropType.number.isRequired,
  totalProductsCount: PropType.number.isRequired,
  keyword: PropType.string.isRequired,
  onKeywordChange: PropType.func.isRequired,
  category: PropType.string.isRequired,
  onCategoryChange: PropType.func.isRequired,
  stockFilter: PropType.string.isRequired,
  onStockChange: PropType.func.isRequired,
  counts: PropType.objectOf(PropType.number).isRequired
};

export default ProductsNavbar;
