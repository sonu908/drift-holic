import { CheckOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { PriceTag, StockStatus, WhatsAppButton } from '@/components/common';
import { WishlistButton } from '@/components/product';
import { useBasket } from '@/hooks';
import PropType from 'prop-types';
import React from 'react';
import { Link } from 'react-router-dom';

// Wide product card used for the hero product of the "Featured" section.
const FeaturedSpotlight = ({ product }) => {
  const { isItemOnBasket, addToBasket } = useBasket();
  const inCart = isItemOnBasket(product.id);
  const url = `/product/${product.id}`;

  return (
    <article className="spotlight">
      <Link className="spotlight-media" to={url} tabIndex={-1} aria-hidden="true">
        <img src={product.image} alt={product.name} />
        {product.badge && <span className="badge-tag">{product.badge}</span>}
      </Link>
      <div className="spotlight-body">
        <WishlistButton className="spotlight-wish" product={product} />
        <h3 className="spotlight-title"><Link to={url}>{product.name}</Link></h3>
        <p className="spotlight-sub">
          {[product.scale && `${product.scale} Scale`, product.subtitle].filter(Boolean).join(' • ')}
        </p>
        <PriceTag price={product.price} originalPrice={product.originalPrice} size="lg" />
        <StockStatus quantity={product.maxQuantity} />
        <div className="spotlight-actions">
          <button
            className={`button button-large ${inCart ? 'button-outline' : 'button-cta'}`}
            disabled={product.maxQuantity <= 0}
            onClick={() => addToBasket(product)}
            type="button"
          >
            {inCart ? <CheckOutlined /> : <ShoppingCartOutlined />}
            {inCart ? 'In Cart' : 'Add to Cart'}
          </button>
          <WhatsAppButton productName={product.name} />
        </div>
      </div>
    </article>
  );
};

FeaturedSpotlight.propTypes = {
  product: PropType.shape({
    id: PropType.string,
    name: PropType.string,
    image: PropType.string,
    badge: PropType.string,
    scale: PropType.string,
    subtitle: PropType.string,
    price: PropType.number,
    originalPrice: PropType.number,
    maxQuantity: PropType.number
  }).isRequired
};

export default FeaturedSpotlight;
