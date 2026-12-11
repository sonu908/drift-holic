import { WarningOutlined } from '@ant-design/icons';
import { EDIT_PRODUCT } from '@/constants/routes';
import { getStockAlerts } from '@/helpers/inventory';
import PropType from 'prop-types';
import React from 'react';
import { Link } from 'react-router-dom';
import StockBadge from './StockBadge';

// Low-stock and out-of-stock warnings with links to fix them.
const StockAlerts = ({ products, limit }) => {
  const alerts = getStockAlerts(products);
  if (alerts.length === 0) return null;

  const shown = limit ? alerts.slice(0, limit) : alerts;

  return (
    <section className="stock-alerts" aria-label="Stock alerts">
      <h2 className="stock-alerts-title">
        <WarningOutlined />
        {`${alerts.length} product${alerts.length === 1 ? ' needs' : 's need'} restocking`}
      </h2>
      <ul>
        {shown.map((product) => (
          <li key={product.id}>
            <Link to={`${EDIT_PRODUCT}/${product.id}`}>{product.name}</Link>
            <span className="stock-alerts-qty">{`${product.maxQuantity || 0} left`}</span>
            <StockBadge stock={product.maxQuantity} />
          </li>
        ))}
      </ul>
    </section>
  );
};

StockAlerts.propTypes = {
  products: PropType.arrayOf(PropType.object).isRequired,
  limit: PropType.number
};

StockAlerts.defaultProps = {
  limit: 0
};

export default StockAlerts;
