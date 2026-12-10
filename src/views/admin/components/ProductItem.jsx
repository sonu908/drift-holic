import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { getCategory } from '@/constants/categories';
import { EDIT_PRODUCT } from '@/constants/routes';
import { displayDate, displayMoney } from '@/helpers/utils';
import PropType from 'prop-types';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeProduct } from '@/redux/actions/productActions';

const ProductItem = ({ product }) => {
  const dispatch = useDispatch();
  const [isConfirming, setConfirming] = useState(false);

  return (
    <tr className={isConfirming ? 'is-confirming' : ''}>
      <td><img className="admin-table-img" src={product.image} alt="" /></td>
      <td>
        <strong>{product.name}</strong>
        <small>{product.brand}</small>
      </td>
      <td>{getCategory(product.category)?.name || '—'}</td>
      <td>{displayMoney(product.price)}</td>
      <td>{product.maxQuantity}</td>
      <td>{product.dateAdded ? displayDate(product.dateAdded) : '—'}</td>
      <td className="admin-table-actions">
        {isConfirming ? (
          <>
            <span>Delete?</span>
            <button className="button button-small button-outline" onClick={() => setConfirming(false)} type="button">
              No
            </button>
            <button className="button button-small button-danger" onClick={() => dispatch(removeProduct(product.id))} type="button">
              Yes
            </button>
          </>
        ) : (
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
    image: PropType.string,
    dateAdded: PropType.number
  }).isRequired
};

export default ProductItem;
