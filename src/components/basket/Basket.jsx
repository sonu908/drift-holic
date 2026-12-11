import { CloseOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { Boundary } from '@/components/common';
import { CHECKOUT_STEP_1, SHOP } from '@/constants/routes';
import { calculateTotal, closeBasket, displayMoney } from '@/helpers/utils';
import React, { useEffect } from 'react';
import { useCatalog } from '@/hooks';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useHistory } from 'react-router-dom';
import { clearBasket, syncBasket } from '@/redux/actions/basketActions';
import BasketItem from './BasketItem';

const Basket = () => {
  const basket = useSelector((state) => state.basket);
  const catalog = useCatalog();
  const history = useHistory();
  const dispatch = useDispatch();
  const itemCount = basket.reduce((n, item) => n + item.quantity, 0);
  const subtotal = calculateTotal(basket.map((product) => product.price * product.quantity));

  // Reflect inventory changes (price, stock, removed products) in the cart.
  useEffect(() => {
    dispatch(syncBasket(catalog));
  }, [catalog]);

  useEffect(() => {
    const onKeyDown = (e) => { if (e.key === 'Escape') closeBasket(); };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  // Guests can check out; no sign-in needed.
  const onCheckOut = () => {
    if (basket.length === 0) return;
    closeBasket();
    history.push(CHECKOUT_STEP_1);
  };

  return (
    <Boundary>
      <div className="basket-overlay" onClick={closeBasket} role="presentation" />
      <aside className="basket" aria-label="Shopping cart">
        <div className="basket-header">
          <h3 className="basket-title">
            Your Cart
            <span>{`(${itemCount} ${itemCount === 1 ? 'item' : 'items'})`}</span>
          </h3>
          <button aria-label="Close cart" className="header-icon-button" onClick={closeBasket} type="button">
            <CloseOutlined />
          </button>
        </div>
        <div className="basket-list">
          {basket.length === 0 ? (
            <div className="basket-empty">
              <ShoppingCartOutlined />
              <p>Your cart is empty</p>
              <Link className="button button-small" onClick={closeBasket} to={SHOP}>
                Start Shopping
              </Link>
            </div>
          ) : basket.map((product) => (
            <BasketItem key={product.id} product={product} />
          ))}
        </div>
        {basket.length > 0 && (
          <div className="basket-footer">
            <div className="basket-total">
              <span>Subtotal</span>
              <strong>{displayMoney(subtotal)}</strong>
            </div>
            <p className="basket-note">Free shipping across India. Taxes included.</p>
            <button className="button button-cta button-block" onClick={onCheckOut} type="button">
              Checkout
            </button>
            <button className="button-link basket-clear" onClick={() => dispatch(clearBasket())} type="button">
              Clear cart
            </button>
          </div>
        )}
      </aside>
    </Boundary>
  );
};

export default Basket;
