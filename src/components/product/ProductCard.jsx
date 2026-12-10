import { CheckOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { ImageLoader, PriceTag } from '@/components/common';
import { discountPercent } from '@/helpers/utils';
import { useBasket } from '@/hooks';
import PropType from 'prop-types';
import React from 'react';
import { Link } from 'react-router-dom';
import WishlistButton from './WishlistButton';

const ProductCard = ({ product }) => {
  const { isItemOnBasket, addToBasket } = useBasket();
  const inCart = isItemOnBasket(product.id);
  const off = discountPercent(product.price, product.originalPrice);
  const url = `/product/${product.id}`;
  const outOfStock = product.maxQuantity <= 0;

  return (
    <article className="product-card">
      <Link className="product-card-media" to={url} tabIndex={-1} aria-hidden="true">
        <ImageLoader alt={product.name} className="product-card-img" src={product.image} />
        {product.badge && <span className="badge-tag">{product.badge}</span>}
        {off > 0 && <span className="product-card-off">{`-${off}%`}</span>}
      </Link>
      <WishlistButton className="product-card-wish" product={product} />
      <div className="product-card-body">
        <span className="product-card-meta">
          {[product.scale, product.brand].filter(Boolean).join(' • ')}
        </span>
        <h3 className="product-card-title">
          <Link to={url}>{product.name}</Link>
        </h3>
        {product.subtitle && <p className="product-card-sub">{product.subtitle}</p>}
        <PriceTag price={product.price} originalPrice={product.originalPrice} size="sm" />
        <button
          className={`button button-small button-block ${inCart ? 'button-outline' : 'button-cta'}`}
          disabled={outOfStock}
          onClick={() => addToBasket(product)}
          type="button"
        >
          {inCart ? <CheckOutlined /> : <ShoppingCartOutlined />}
          {outOfStock && 'Out of Stock'}
          {!outOfStock && (inCart ? 'In Cart' : 'Add to Cart')}
        </button>
      </div>
    </article>
  );
};

ProductCard.propTypes = {
  product: PropType.shape({
    id: PropType.string.isRequired,
    name: PropType.string.isRequired,
    brand: PropType.string,
    scale: PropType.string,
    subtitle: PropType.string,
    badge: PropType.string,
    image: PropType.string,
    price: PropType.number.isRequired,
    originalPrice: PropType.number,
    maxQuantity: PropType.number
  }).isRequired
};

export default ProductCard;
