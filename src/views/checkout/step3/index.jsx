import { ArrowLeftOutlined, LockOutlined } from '@ant-design/icons';
import { CHECKOUT_STEP_1, CHECKOUT_STEP_2, PAYMENT } from '@/constants/routes';
import { EXPRESS_SHIPPING_FEE } from '@/constants/site';
import { useDocumentTitle, useScrollTop } from '@/hooks';
import PropType from 'prop-types';
import React from 'react';
import { Redirect, useHistory } from 'react-router-dom';
import { OrderTotals, StepTracker } from '../components';
import withCheckout from '../hoc/withCheckout';

// Final review. "Proceed to Pay" opens the blank payment page,
// where a payment gateway can be connected later.
const Payment = ({ shipping, subtotal }) => {
  useDocumentTitle('Checkout: Payment');
  useScrollTop();
  const history = useHistory();

  if (!shipping || !shipping.isDone) {
    return <Redirect to={CHECKOUT_STEP_1} />;
  }

  const shippingFee = shipping.isExpress ? EXPRESS_SHIPPING_FEE : 0;
  const mobile = shipping.mobile?.value ? `+${shipping.mobile.value}` : '';

  return (
    <div className="checkout">
      <StepTracker current={3} />
      <div className="checkout-card">
        <h2 className="checkout-title">Payment</h2>
        <div className="checkout-review">
          <div className="checkout-review-head">
            <h4>Deliver to</h4>
            <button className="button-link" onClick={() => history.push(CHECKOUT_STEP_2)} type="button">
              Edit
            </button>
          </div>
          <p>
            <strong>{shipping.fullname}</strong>
            <br />
            {shipping.address}
            <br />
            <span className="text-subtle">{[shipping.email, mobile].filter(Boolean).join(' · ')}</span>
          </p>
        </div>
        <OrderTotals subtotal={subtotal} shippingFee={shippingFee} />
        <div className="checkout-actions">
          <button className="button button-outline" onClick={() => history.push(CHECKOUT_STEP_2)} type="button">
            <ArrowLeftOutlined />
            Back
          </button>
          <button className="button button-cta" onClick={() => history.push(PAYMENT)} type="button">
            <LockOutlined />
            Proceed to Pay
          </button>
        </div>
      </div>
    </div>
  );
};

Payment.propTypes = {
  shipping: PropType.shape({
    isDone: PropType.bool,
    isExpress: PropType.bool,
    fullname: PropType.string,
    email: PropType.string,
    address: PropType.string,
    mobile: PropType.shape({ value: PropType.string })
  }).isRequired,
  subtotal: PropType.number.isRequired
};

export default withCheckout(Payment);
