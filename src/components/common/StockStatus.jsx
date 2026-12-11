import { getStockLevel } from '@/helpers/inventory';
import PropType from 'prop-types';
import React from 'react';

const StockStatus = ({ quantity }) => {
  const level = getStockLevel(quantity);

  return (
    <p className={`stock-status ${level === 'out' ? 'is-out-of-stock' : 'is-in-stock'}`}>
      <span className="stock-status-dot" aria-hidden="true" />
      {level === 'out' && 'Out of Stock'}
      {level === 'low' && `Only ${quantity} left`}
      {level === 'in' && 'In Stock'}
    </p>
  );
};

StockStatus.propTypes = {
  quantity: PropType.number.isRequired
};

export default StockStatus;
