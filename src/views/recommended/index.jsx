import { MessageDisplay, PageHeader } from '@/components/common';
import { ProductGrid } from '@/components/product';
import { useDocumentTitle, useProductCollection, useScrollTop } from '@/hooks';
import heroImg from '@/images/product-bronco.jpg';
import React from 'react';

const RecommendedProducts = () => {
  useDocumentTitle('Recommended Products');
  useScrollTop();
  const products = useProductCollection({ recommended: true });

  return (
    <main className="content">
      <PageHeader
        title="Recommended"
        subtitle="Great picks for first-timers and seasoned bashers alike."
        image={heroImg}
        crumbs={[{ label: 'Recommended' }]}
      />
      {products.length > 0
        ? <ProductGrid products={products} />
        : <MessageDisplay message="No recommended products yet." />}
    </main>
  );
};

export default RecommendedProducts;
