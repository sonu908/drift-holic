import { CheckOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import {
  ImageLoader, MessageDisplay, PriceTag, SectionHeader, StockStatus, TrustBar, WhatsAppButton
} from '@/components/common';
import { ProductGrid, WishlistButton } from '@/components/product';
import { categoryPath, getCategory } from '@/constants/categories';
import { RECOMMENDED_PRODUCTS, SHOP } from '@/constants/routes';
import { discountPercent, openBasket } from '@/helpers/utils';
import {
  useBasket, useDocumentTitle, useProduct, useProductCollection, useScrollTop
} from '@/hooks';
import React, { useEffect, useState } from 'react';
import { Link, useHistory, useParams } from 'react-router-dom';

const ViewProduct = () => {
  const { id } = useParams();
  const history = useHistory();
  const { product } = useProduct(id);
  const { addToBasket, isItemOnBasket, removeItem } = useBasket();
  const [selectedImage, setSelectedImage] = useState(product?.image || '');

  useScrollTop();
  useDocumentTitle(product?.name || 'Product');

  const sameCategory = useProductCollection({ category: product?.category, exclude: id, limit: 4 });
  const recommended = useProductCollection({ recommended: true, exclude: id, limit: 4 });
  const related = sameCategory.length >= 2 ? sameCategory : recommended;

  useEffect(() => {
    setSelectedImage(product?.image);
    window.scrollTo(0, 0);
  }, [id, product?.image]);

  if (!product) {
    return (
      <main className="content">
        <MessageDisplay
          message="Product not found"
          description="It may have been removed or the link is incorrect."
          action={() => history.push(SHOP)}
          buttonLabel="Back to Shop"
        />
      </main>
    );
  }

  const category = getCategory(product.category);
  const inCart = isItemOnBasket(product.id);
  const outOfStock = product.maxQuantity <= 0;
  const off = discountPercent(product.price, product.originalPrice);
  const gallery = product.imageCollection?.length ? product.imageCollection : [{ id: 'main', url: product.image }];

  return (
    <main className="content product-view">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to={SHOP}>Shop</Link>
        {category && (
          <>
            <span aria-hidden="true">/</span>
            <Link to={categoryPath(category.slug)}>{category.name}</Link>
          </>
        )}
        <span aria-hidden="true">/</span>
        <span>{product.name}</span>
      </nav>

      <div className="product-view-grid">
        <div className="product-gallery">
          <div className="product-gallery-main">
            <ImageLoader alt={product.name} className="product-gallery-img" src={selectedImage || product.image} />
            {product.badge && <span className="badge-tag">{product.badge}</span>}
            {off > 0 && <span className="product-card-off">{`-${off}%`}</span>}
          </div>
          {gallery.length > 1 && (
            <div className="product-gallery-thumbs">
              {gallery.map((image, i) => (
                <button
                  aria-label={`Show image ${i + 1}`}
                  className={`product-gallery-thumb ${selectedImage === image.url ? 'is-active' : ''}`}
                  key={image.id}
                  onClick={() => setSelectedImage(image.url)}
                  type="button"
                >
                  <img src={image.url} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="product-info">
          <span className="product-info-brand">{product.brand}</span>
          <h1 className="product-info-title">{product.name}</h1>
          <p className="product-info-sub">
            {[product.scale && `${product.scale} Scale`, product.subtitle].filter(Boolean).join(' • ')}
          </p>
          <PriceTag price={product.price} originalPrice={product.originalPrice} size="lg" showDiscount />
          <p className="product-info-tax">Inclusive of all taxes. Free shipping across India.</p>
          <StockStatus quantity={product.maxQuantity} />

          <div className="product-info-actions">
            <button
              className={`button button-large ${inCart ? 'button-outline' : 'button-cta'}`}
              disabled={outOfStock}
              onClick={() => (inCart ? openBasket() : addToBasket(product))}
              type="button"
            >
              {inCart ? <CheckOutlined /> : <ShoppingCartOutlined />}
              {inCart ? 'In Cart: View' : 'Add to Cart'}
            </button>
            <WishlistButton className="product-info-wish" product={product} />
            <WhatsAppButton productName={product.name} />
          </div>
          {inCart && (
            <button className="button-link product-info-remove" onClick={() => removeItem(product.id)} type="button">
              Remove from cart
            </button>
          )}

          <p className="product-info-desc">{product.description}</p>

          {product.specs?.length > 0 && (
            <dl className="product-specs">
              {product.specs.map((spec) => (
                <div className="product-specs-row" key={spec.label}>
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <TrustBar compact />
        </div>
      </div>

      {related.length > 0 && (
        <section className="section">
          <SectionHeader title="You May Also Like" linkTo={RECOMMENDED_PRODUCTS} />
          <ProductGrid products={related} />
        </section>
      )}
    </main>
  );
};

export default ViewProduct;
