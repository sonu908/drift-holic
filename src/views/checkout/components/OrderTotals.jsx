import { displayMoney } from '@/helpers/utils';
import PropType from 'prop-types';
import React from 'react';

const OrderTotals = ({ subtotal, shippingFee, showShipping }) => (
  <dl className="order-totals">
    <div>
      <dt>Subtotal</dt>
      <dd>{displayMoney(subtotal)}</dd>
    </div>
    {showShipping && (
      <div>
        <dt>Shipping</dt>
        <dd>{shippingFee ? displayMoney(shippingFee) : 'Free'}</dd>
      </div>
    )}
    <div className="order-totals-grand">
      <dt>Total</dt>
      <dd>{displayMoney(subtotal + (shippingFee || 0))}</dd>
    </div>
  </dl>
);

OrderTotals.defaultProps = {
  shippingFee: 0,
  showShipping: true
};

OrderTotals.propTypes = {
  subtotal: PropType.number.isRequired,
  shippingFee: PropType.number,
  showShipping: PropType.bool
};

export default OrderTotals;
