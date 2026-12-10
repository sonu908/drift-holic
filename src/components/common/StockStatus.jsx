import PropType from 'prop-types';
import React from 'react';

const StockStatus = ({ quantity }) => {
  const inStock = quantity > 0;
  const low = inStock && quantity <= 5;

  return (
    <p className={`stock-status ${inStock ? 'is-in-stock' : 'is-out-of-stock'}`}>
      <span className="stock-status-dot" aria-hidden="true" />
      {!inStock && 'Out of Stock'}
      {inStock && (low ? `Only ${quantity} left` : 'In Stock')}
    </p>
  );
};

StockStatus.propTypes = {
  quantity: PropType.number.isRequired
};

export default StockStatus;
