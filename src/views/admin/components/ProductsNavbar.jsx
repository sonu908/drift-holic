import { FilterOutlined, PlusOutlined } from '@ant-design/icons';
import { FiltersToggle, SearchBar } from '@/components/common';
import { ADD_PRODUCT } from '@/constants/routes';
import PropType from 'prop-types';
import React from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { applyFilter } from '@/redux/actions/filterActions';

const ProductsNavbar = ({ productsCount, totalProductsCount }) => {
  const dispatch = useDispatch();

  return (
    <div className="admin-toolbar">
      <h1 className="admin-title">
        Products
        <span>{`${productsCount} / ${totalProductsCount}`}</span>
      </h1>
      <SearchBar onSearch={(keyword) => dispatch(applyFilter({ keyword }))} />
      <FiltersToggle>
        {({ onClick }) => (
          <button className="button button-small button-outline" onClick={onClick} type="button">
            <FilterOutlined />
            Filters
          </button>
        )}
      </FiltersToggle>
      <Link className="button button-small" to={ADD_PRODUCT}>
        <PlusOutlined />
        Add Product
      </Link>
    </div>
  );
};

ProductsNavbar.propTypes = {
  productsCount: PropType.number.isRequired,
  totalProductsCount: PropType.number.isRequired
};

export default ProductsNavbar;
