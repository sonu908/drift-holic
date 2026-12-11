import PropType from 'prop-types';
import React from 'react';
import ProductItem from './ProductItem';

const ProductsTable = ({ filteredProducts }) => (
  <div className="admin-table-wrap">
    <table className="admin-table inventory-table">
      <thead>
        <tr>
          <th scope="col"><span className="sr-only">Image</span></th>
          <th scope="col">Product</th>
          <th scope="col">Category</th>
          <th scope="col">Price (₹)</th>
          <th scope="col">Stock</th>
          <th scope="col">Status</th>
          <th scope="col"><span className="sr-only">Actions</span></th>
        </tr>
      </thead>
      <tbody>
        {filteredProducts.map((product) => <ProductItem key={product.id} product={product} />)}
      </tbody>
    </table>
  </div>
);

ProductsTable.propTypes = {
  filteredProducts: PropType.arrayOf(PropType.object).isRequired
};

export default ProductsTable;
