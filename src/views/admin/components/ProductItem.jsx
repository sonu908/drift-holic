import {
  CheckOutlined, DeleteOutlined, EditOutlined, UndoOutlined
} from '@ant-design/icons';
import { getCategory } from '@/constants/categories';
import { EDIT_PRODUCT } from '@/constants/routes';
import { getStockLevel } from '@/helpers/inventory';
import PropType from 'prop-types';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { editProduct, removeProduct } from '@/redux/actions/productActions';
import StockBadge from './StockBadge';

const isWholeNumber = (value, min) => /^\d+$/.test(String(value)) && Number(value) >= min;

// One inventory row: price and stock can be edited in place.
const ProductItem = ({ product }) => {
  const dispatch = useDispatch();
  const [isConfirming, setConfirming] = useState(false);
  const [price, setPrice] = useState(String(product.price));
  const [stock, setStock] = useState(String(product.maxQuantity ?? 0));

  // Show the saved values after an update.
  useEffect(() => setPrice(String(product.price)), [product.price]);
  useEffect(() => setStock(String(product.maxQuantity ?? 0)), [product.maxQuantity]);

  const priceValid = isWholeNumber(price, 1);
  const stockValid = isWholeNumber(stock, 0);
  const isDirty = price !== String(product.price) || stock !== String(product.maxQuantity ?? 0);

  const onSave = () => {
    if (!priceValid || !stockValid) return;
    dispatch(editProduct(
      product.id,
      { price: Number(price), maxQuantity: Number(stock) },
      { redirect: false, message: `${product.name} updated` }
    ));
  };

  const onReset = () => {
    setPrice(String(product.price));
    setStock(String(product.maxQuantity ?? 0));
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter') onSave();
    if (e.key === 'Escape') onReset();
  };

  return (
    <tr className={`${isConfirming ? 'is-confirming' : ''} is-stock-${getStockLevel(product.maxQuantity)}`}>
      <td><img className="admin-table-img" src={product.image} alt="" /></td>
      <td>
        <strong>{product.name}</strong>
        <small>{product.brand}</small>
      </td>
      <td>{getCategory(product.category)?.name || '—'}</td>
      <td>
        <input
          aria-invalid={!priceValid}
          aria-label={`Price for ${product.name}`}
          className={`inventory-input ${priceValid ? '' : 'input-error'}`}
          inputMode="numeric"
          onChange={(e) => setPrice(e.target.value.trim())}
          onKeyDown={onKeyDown}
          value={price}
        />
      </td>
      <td>
        <input
          aria-invalid={!stockValid}
          aria-label={`Stock for ${product.name}`}
          className={`inventory-input inventory-input-sm ${stockValid ? '' : 'input-error'}`}
          inputMode="numeric"
          onChange={(e) => setStock(e.target.value.trim())}
          onKeyDown={onKeyDown}
          value={stock}
        />
      </td>
      <td><StockBadge stock={product.maxQuantity} /></td>
      <td className="admin-table-actions">
        {isConfirming && (
          <>
            <span>Delete?</span>
            <button className="button button-small button-outline" onClick={() => setConfirming(false)} type="button">
              No
            </button>
            <button className="button button-small button-danger" onClick={() => dispatch(removeProduct(product.id))} type="button">
              Yes
            </button>
          </>
        )}
        {!isConfirming && isDirty && (
          <>
            <button
              aria-label={`Save price and stock for ${product.name}`}
              className="button button-small"
              disabled={!priceValid || !stockValid}
              onClick={onSave}
              title={priceValid && stockValid ? 'Save' : 'Price must be 1 or more; stock 0 or more (whole numbers)'}
              type="button"
            >
              <CheckOutlined />
              Save
            </button>
            <button aria-label="Undo changes" className="button button-small button-outline" onClick={onReset} type="button">
              <UndoOutlined />
            </button>
          </>
        )}
        {!isConfirming && !isDirty && (
          <>
            <Link aria-label={`Edit ${product.name}`} className="button button-small button-outline" to={`${EDIT_PRODUCT}/${product.id}`}>
              <EditOutlined />
            </Link>
            <button
              aria-label={`Delete ${product.name}`}
              className="button button-small button-danger"
              onClick={() => setConfirming(true)}
              type="button"
            >
              <DeleteOutlined />
            </button>
          </>
        )}
      </td>
    </tr>
  );
};

ProductItem.propTypes = {
  product: PropType.shape({
    id: PropType.string,
    name: PropType.string,
    brand: PropType.string,
    category: PropType.string,
    price: PropType.number,
    maxQuantity: PropType.number,
    image: PropType.string
  }).isRequired
};

export default ProductItem;
