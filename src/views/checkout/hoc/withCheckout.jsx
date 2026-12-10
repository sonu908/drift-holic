import { calculateTotal } from '@/helpers/utils';
import React from 'react';
import { useSelector } from 'react-redux';
import { Redirect, withRouter } from 'react-router-dom';

// Guards checkout steps: needs a non-empty cart (no sign-in required).
// `subtotal` is the items total only; shipping is added per step.
const withCheckout = (Component) => withRouter((props) => {
  const state = useSelector((store) => ({
    basket: store.basket,
    shipping: store.checkout.shipping,
    profile: store.profile || {}
  }));

  if (state.basket.length === 0) return <Redirect to="/" />;

  return (
    <main className="content">
      <Component
        {...props}
        basket={state.basket}
        profile={state.profile}
        shipping={state.shipping}
        subtotal={calculateTotal(state.basket.map((product) => product.price * product.quantity))}
      />
    </main>
  );
});

export default withCheckout;
