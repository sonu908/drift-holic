import { LoadingOutlined } from '@ant-design/icons';
import { useDocumentTitle, useScrollTop } from '@/hooks';
import React, { lazy, Suspense } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addProduct } from '@/redux/actions/productActions';

const ProductForm = lazy(() => import('../components/ProductForm'));

const EMPTY_PRODUCT = {
  name: '',
  brand: '',
  category: '',
  scale: '',
  subtitle: '',
  badge: '',
  price: 0,
  originalPrice: 0,
  maxQuantity: 0,
  description: '',
  keywords: [],
  image: '',
  isFeatured: false,
  isRecommended: false,
  imageCollection: []
};

const AddProduct = () => {
  useScrollTop();
  useDocumentTitle('Add Product | Admin');
  const isLoading = useSelector((state) => state.app.loading);
  const dispatch = useDispatch();

  return (
    <div className="product-form-container">
      <h1 className="admin-title">Add New Product</h1>
      <Suspense fallback={<div className="message-display"><LoadingOutlined /></div>}>
        <ProductForm
          isLoading={isLoading}
          onSubmit={(product) => dispatch(addProduct(product))}
          product={EMPTY_PRODUCT}
        />
      </Suspense>
    </div>
  );
};

export default AddProduct;
