import { MinusOutlined, PlusOutlined } from '@ant-design/icons';
import PropType from 'prop-types';
import React from 'react';
import { useDispatch } from 'react-redux';
import { addQtyItem, minusQtyItem } from '@/redux/actions/basketActions';

const BasketItemControl = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <div className="qty-control" role="group" aria-label={`Quantity for ${product.name}`}>
      <button
        aria-label="Decrease quantity"
        disabled={product.quantity <= 1}
        onClick={() => dispatch(minusQtyItem(product.id))}
        type="button"
      >
        <MinusOutlined />
      </button>
      <span aria-live="polite">{product.quantity}</span>
      <button
        aria-label="Increase quantity"
        disabled={product.quantity >= product.maxQuantity}
        onClick={() => dispatch(addQtyItem(product.id))}
        type="button"
      >
        <PlusOutlined />
      </button>
    </div>
  );
};

BasketItemControl.propTypes = {
  product: PropType.shape({
    id: PropType.string,
    name: PropType.string,
    quantity: PropType.number,
    maxQuantity: PropType.number
  }).isRequired
};

export default BasketItemControl;
