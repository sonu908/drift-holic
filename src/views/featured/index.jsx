import { MessageDisplay, PageHeader } from '@/components/common';
import { ProductGrid } from '@/components/product';
import { useDocumentTitle, useProductCollection, useScrollTop } from '@/hooks';
import heroImg from '@/images/hero-bronco.jpg';
import React from 'react';

const FeaturedProducts = () => {
  useDocumentTitle('Featured Products');
  useScrollTop();
  const products = useProductCollection({ featured: true });

  return (
    <main className="content">
      <PageHeader
        title="Featured Products"
        subtitle="Hand-picked machines our team can't stop driving."
        image={heroImg}
        crumbs={[{ label: 'Featured' }]}
      />
      {products.length > 0
        ? <ProductGrid products={products} />
        : <MessageDisplay message="No featured products yet." />}
    </main>
  );
};

export default FeaturedProducts;
