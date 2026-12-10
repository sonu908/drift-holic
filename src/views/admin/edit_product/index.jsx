import { LoadingOutlined } from '@ant-design/icons';
import { ADMIN_PRODUCTS } from '@/constants/routes';
import { useDocumentTitle, useProduct, useScrollTop } from '@/hooks';
import React, { lazy, Suspense } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Redirect, useParams } from 'react-router-dom';
import { editProduct } from '@/redux/actions/productActions';

const ProductForm = lazy(() => import('../components/ProductForm'));

const EditProduct = () => {
  useDocumentTitle('Edit Product | Admin');
  useScrollTop();
  const { id } = useParams();
  const { product } = useProduct(id);
  const isLoading = useSelector((state) => state.app.loading);
  const dispatch = useDispatch();

  if (!product) return <Redirect to={ADMIN_PRODUCTS} />;

  return (
    <div className="product-form-container">
      <h1 className="admin-title">Edit Product</h1>
      <Suspense fallback={<div className="message-display"><LoadingOutlined /></div>}>
        <ProductForm
          isLoading={isLoading}
          onSubmit={(updates) => dispatch(editProduct(product.id, updates))}
          product={product}
        />
      </Suspense>
    </div>
  );
};

export default EditProduct;
