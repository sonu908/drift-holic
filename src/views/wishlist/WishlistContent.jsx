import { HeartOutlined } from '@ant-design/icons';
import { MessageDisplay } from '@/components/common';
import { ProductGrid } from '@/components/product';
import { SHOP } from '@/constants/routes';
import { useCatalog } from '@/hooks';
import React from 'react';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';

// Shared by the /wishlist page and the account "Wishlist" tab.
const WishlistContent = () => {
  const ids = useSelector((state) => state.wishlist);
  const catalog = useCatalog();
  const history = useHistory();
  const products = ids.map((id) => catalog.find((p) => p.id === id)).filter(Boolean);

  if (products.length === 0) {
    return (
      <MessageDisplay
        icon={<HeartOutlined />}
        message="Your wishlist is empty"
        description="Tap the heart on any product to save it for later."
        action={() => history.push(SHOP)}
        buttonLabel="Explore Products"
      />
    );
  }

  return <ProductGrid products={products} />;
};

export default WishlistContent;
