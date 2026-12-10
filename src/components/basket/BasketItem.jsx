import { DeleteOutlined } from '@ant-design/icons';
import { displayMoney } from '@/helpers/utils';
import PropType from 'prop-types';
import React from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromBasket } from '@/redux/actions/basketActions';
import BasketItemControl from './BasketItemControl';

const BasketItem = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <div className="basket-item">
      <Link className="basket-item-img" to={`/product/${product.id}`}>
        <img alt={product.name} src={product.image} />
      </Link>
      <div className="basket-item-info">
        <Link className="basket-item-name" to={`/product/${product.id}`}>
          {product.name}
        </Link>
        <span className="basket-item-meta">
          {[product.scale, product.subtitle].filter(Boolean).join(' • ')}
        </span>
        <div className="basket-item-bottom">
          <BasketItemControl product={product} />
          <strong className="basket-item-price">{displayMoney(product.price * product.quantity)}</strong>
        </div>
      </div>
      <button
        aria-label={`Remove ${product.name}`}
        className="basket-item-remove"
        onClick={() => dispatch(removeFromBasket(product.id))}
        type="button"
      >
        <DeleteOutlined />
      </button>
    </div>
  );
};

BasketItem.propTypes = {
  product: PropType.shape({
    id: PropType.string,
    name: PropType.string,
    price: PropType.number,
    quantity: PropType.number,
    maxQuantity: PropType.number,
    scale: PropType.string,
    subtitle: PropType.string,
    image: PropType.string
  }).isRequired
};

export default BasketItem;
