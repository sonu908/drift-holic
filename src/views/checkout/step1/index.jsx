import { ArrowRightOutlined, ShopOutlined } from '@ant-design/icons';
import { BasketItem } from '@/components/basket';
import { CHECKOUT_STEP_2, SHOP } from '@/constants/routes';
import { useDocumentTitle, useScrollTop } from '@/hooks';
import PropType from 'prop-types';
import React from 'react';
import { useHistory } from 'react-router-dom';
import { OrderTotals, StepTracker } from '../components';
import withCheckout from '../hoc/withCheckout';

const OrderSummary = ({ basket, subtotal }) => {
  useDocumentTitle('Checkout: Order Summary');
  useScrollTop();
  const history = useHistory();

  return (
    <div className="checkout">
      <StepTracker current={1} />
      <div className="checkout-card">
        <h2 className="checkout-title">Order Summary</h2>
        <p className="text-subtle">Review the items in your cart.</p>
        <div className="checkout-items">
          {basket.map((product) => <BasketItem key={product.id} product={product} />)}
        </div>
        <OrderTotals subtotal={subtotal} showShipping={false} />
        <div className="checkout-actions">
          <button className="button button-outline" onClick={() => history.push(SHOP)} type="button">
            <ShopOutlined />
            Continue Shopping
          </button>
          <button className="button button-cta" onClick={() => history.push(CHECKOUT_STEP_2)} type="button">
            Shipping Details
            <ArrowRightOutlined />
          </button>
        </div>
      </div>
    </div>
  );
};

OrderSummary.propTypes = {
  basket: PropType.arrayOf(PropType.object).isRequired,
  subtotal: PropType.number.isRequired
};

export default withCheckout(OrderSummary);
