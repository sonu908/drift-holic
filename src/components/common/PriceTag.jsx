import { discountPercent, displayMoney } from '@/helpers/utils';
import PropType from 'prop-types';
import React from 'react';

const PriceTag = ({
  price, originalPrice, size, showDiscount
}) => {
  const off = discountPercent(price, originalPrice);

  return (
    <div className={`price-tag price-tag-${size}`}>
      <span className="price-tag-current">{displayMoney(price)}</span>
      {off > 0 && (
        <>
          <s className="price-tag-original">
            <span className="sr-only">Original price </span>
            {displayMoney(originalPrice)}
          </s>
          {showDiscount && <span className="price-tag-off">{`${off}% OFF`}</span>}
        </>
      )}
    </div>
  );
};

PriceTag.defaultProps = {
  originalPrice: 0,
  size: 'md',
  showDiscount: false
};

PriceTag.propTypes = {
  price: PropType.number.isRequired,
  originalPrice: PropType.number,
  size: PropType.oneOf(['sm', 'md', 'lg']),
  showDiscount: PropType.bool
};

export default PriceTag;
