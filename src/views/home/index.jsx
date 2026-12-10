import { SectionHeader, TrustBar } from '@/components/common';
import {
  CategoryGrid, CommunityBanner, FeaturedSpotlight, HeroSlider
} from '@/components/home';
import { ProductGrid } from '@/components/product';
import { FEATURED_PRODUCTS, RECOMMENDED_PRODUCTS, SHOP } from '@/constants/routes';
import { useDocumentTitle, useProductCollection, useScrollTop } from '@/hooks';
import React from 'react';

const Home = () => {
  useDocumentTitle();
  useScrollTop();

  const featured = useProductCollection({ featured: true });
  const recommended = useProductCollection({ recommended: true, limit: 4 });
  const [spotlight, ...moreFeatured] = featured;

  return (
    <main className="home">
      <HeroSlider />
      <div className="container">
        <section className="section">
          <SectionHeader title="Shop by Category" linkTo={SHOP} />
          <CategoryGrid />
        </section>

        {spotlight && (
          <section className="section">
            <SectionHeader title="Featured Products" linkTo={FEATURED_PRODUCTS} />
            <FeaturedSpotlight product={spotlight} />
            {moreFeatured.length > 0 && <ProductGrid products={moreFeatured.slice(0, 4)} />}
          </section>
        )}

        <TrustBar />

        {recommended.length > 0 && (
          <section className="section">
            <SectionHeader title="Recommended for You" linkTo={RECOMMENDED_PRODUCTS} />
            <ProductGrid products={recommended} />
          </section>
        )}

        <CommunityBanner />
      </div>
    </main>
  );
};

export default Home;
