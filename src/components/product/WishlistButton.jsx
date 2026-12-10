import { HeartFilled, HeartOutlined } from '@ant-design/icons';
import { useWishlist } from '@/hooks';
import PropType from 'prop-types';
import React from 'react';

const WishlistButton = ({ product, className }) => {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const active = isWishlisted(product.id);

  return (
    <button
      aria-label={active ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
      aria-pressed={active}
      className={`wishlist-button ${active ? 'is-active' : ''} ${className}`}
      onClick={() => toggleWishlist(product)}
      type="button"
    >
      {active ? <HeartFilled /> : <HeartOutlined />}
    </button>
  );
};

WishlistButton.defaultProps = {
  className: ''
};

WishlistButton.propTypes = {
  product: PropType.shape({
    id: PropType.string,
    name: PropType.string
  }).isRequired,
  className: PropType.string
};

export default WishlistButton;
