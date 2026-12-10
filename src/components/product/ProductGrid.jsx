import PropType from 'prop-types';
import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products }) => (
  <div className="product-grid">
    {products.map((product) => (
      <ProductCard key={product.id} product={product} />
    ))}
  </div>
);

ProductGrid.propTypes = {
  products: PropType.arrayOf(PropType.object).isRequired
};

export default ProductGrid;
