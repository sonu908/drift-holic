import { PageHeader } from '@/components/common';
import { useDocumentTitle, useScrollTop } from '@/hooks';
import React from 'react';
import WishlistContent from './WishlistContent';

const Wishlist = () => {
  useDocumentTitle('Wishlist');
  useScrollTop();

  return (
    <main className="content">
      <PageHeader title="My Wishlist" crumbs={[{ label: 'Wishlist' }]} />
      <WishlistContent />
    </main>
  );
};

export default Wishlist;
