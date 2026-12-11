import { getStockLevel, STOCK_LABELS } from '@/helpers/inventory';
import PropType from 'prop-types';
import React from 'react';

const StockBadge = ({ stock }) => {
  const level = getStockLevel(stock);
  return <span className={`stock-badge is-${level}`}>{STOCK_LABELS[level]}</span>;
};

StockBadge.propTypes = {
  stock: PropType.number
};

StockBadge.defaultProps = {
  stock: 0
};

export default StockBadge;
