import { ShoppingCartOutlined } from '@ant-design/icons';
import { openBasket } from '@/helpers/utils';
import PropType from 'prop-types';
import React from 'react';
import { useSelector } from 'react-redux';

const CartButton = ({ className, label, disabled }) => {
  const count = useSelector((state) => state.basket.reduce((n, item) => n + item.quantity, 0));

  return (
    <button
      aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`}
      className={className}
      data-basket-toggle
      disabled={disabled}
      onClick={openBasket}
      type="button"
    >
      <span className="icon-badge-wrap">
        <ShoppingCartOutlined />
        <span className="icon-badge" aria-hidden="true">{count}</span>
      </span>
      {label && <span className="bottom-nav-label">{label}</span>}
    </button>
  );
};

CartButton.defaultProps = {
  className: 'header-icon-button',
  label: '',
  disabled: false
};

CartButton.propTypes = {
  className: PropType.string,
  label: PropType.string,
  disabled: PropType.bool
};

export default CartButton;
