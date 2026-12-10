import { CheckOutlined, CloseOutlined, LoadingOutlined } from '@ant-design/icons';
import { ImageLoader } from '@/components/common';
import { CustomCreatableSelect, CustomInput, CustomTextarea } from '@/components/formik';
import categories from '@/constants/categories';
import { Field, Form, Formik } from 'formik';
import { useCatalog, useFileHandler } from '@/hooks';
import PropType from 'prop-types';
import React from 'react';
import { selectBrands } from '@/selectors/selector';
import * as Yup from 'yup';

const FormSchema = Yup.object().shape({
  name: Yup.string()
    .required('Product name is required.')
    .max(80, 'Product name must be less than 80 characters.'),
  brand: Yup.string().required('Brand is required.'),
  category: Yup.string().required('Category is required.'),
  scale: Yup.string(),
  subtitle: Yup.string().max(60, 'Keep the subtitle under 60 characters.'),
  badge: Yup.string(),
  price: Yup.number()
    .positive('Price is invalid.')
    .integer('Price should be a whole number.')
    .required('Price is required.'),
  originalPrice: Yup.number()
    .min(0, 'MRP is invalid.')
    .integer('MRP should be a whole number.'),
  description: Yup.string().required('Description is required.'),
  maxQuantity: Yup.number()
    .min(0, 'Stock is invalid.')
    .integer('Stock should be a whole number.')
    .required('Stock is required.'),
  keywords: Yup.array()
    .of(Yup.string())
    .min(1, 'Please enter at least 1 keyword.'),
  isFeatured: Yup.boolean(),
  isRecommended: Yup.boolean()
});

const SelectField = ({
  field, form: { touched, errors }, label, options
}) => (
  <div className="input-group">
    {touched[field.name] && errors[field.name]
      ? <span className="label-input label-error">{errors[field.name]}</span>
      : <label className="label-input" htmlFor={field.name}>{label}</label>}
    {/* eslint-disable-next-line react/jsx-props-no-spreading */}
    <select id={field.name} {...field}>
      {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </div>
);

SelectField.propTypes = {
  field: PropType.shape({ name: PropType.string }).isRequired,
  form: PropType.shape({ touched: PropType.object, errors: PropType.object }).isRequired,
  label: PropType.string.isRequired,
  options: PropType.arrayOf(PropType.object).isRequired
};

const ProductForm = ({ product, onSubmit, isLoading }) => {
  const brandOptions = selectBrands(useCatalog()).map((b) => ({ value: b, label: b }));

  const initFormikValues = {
    name: product.name || '',
    brand: product.brand || '',
    category: product.category || '',
    scale: product.scale || '',
    subtitle: product.subtitle || '',
    badge: product.badge || '',
    price: product.price || 0,
    originalPrice: product.originalPrice || 0,
    maxQuantity: product.maxQuantity || 0,
    description: product.description || '',
    keywords: product.keywords || [],
    isFeatured: product.isFeatured || false,
    isRecommended: product.isRecommended || false
  };

  const {
    imageFile, isFileLoading, onFileChange, removeImage
  } = useFileHandler({ image: {}, imageCollection: product.imageCollection || [] });

  const onSubmitForm = (form) => {
    if (!imageFile.image.file && !product.image) {
      // eslint-disable-next-line no-alert
      alert('Product thumbnail image is required.');
      return;
    }

    onSubmit({
      ...form,
      specs: product.specs || [],
      quantity: 1,
      name_lower: form.name.toLowerCase(),
      dateAdded: product.dateAdded || Date.now(),
      image: imageFile.image.file || product.image,
      imageCollection: imageFile.imageCollection
    });
  };

  return (
    <Formik
      initialValues={initFormikValues}
      validateOnChange
      validationSchema={FormSchema}
      onSubmit={onSubmitForm}
    >
      {({ values, setFieldValue }) => (
        <Form className="product-form" noValidate>
          <div className="product-form-inputs">
            <div className="form-grid">
              <Field disabled={isLoading} name="name" type="text" label="* Product Name" placeholder="e.g. MJX H18P Ford Bronco R" component={CustomInput} />
              <CustomCreatableSelect
                defaultValue={values.brand ? { label: values.brand, value: values.brand } : null}
                name="brand"
                iid="brand"
                options={brandOptions}
                placeholder="Select or create brand"
                label="* Brand"
              />
              <Field
                name="category"
                label="* Category"
                component={SelectField}
                options={[{ value: '', label: 'Select category' }, ...categories.map((c) => ({ value: c.slug, label: c.name }))]}
              />
              <Field disabled={isLoading} name="scale" type="text" label="Scale" placeholder="e.g. 1:10" component={CustomInput} />
              <Field disabled={isLoading} name="subtitle" type="text" label="Subtitle" placeholder="e.g. Brushless 4WD Crawler" component={CustomInput} />
              <Field
                name="badge"
                label="Badge"
                component={SelectField}
                options={[{ value: '', label: 'None' }, { value: 'HOT', label: 'HOT' }, { value: 'NEW', label: 'NEW' }, { value: 'SALE', label: 'SALE' }]}
              />
              <Field disabled={isLoading} name="price" type="number" label="* Price (₹)" component={CustomInput} />
              <Field disabled={isLoading} name="originalPrice" type="number" label="MRP (₹, for strike-through)" component={CustomInput} />
              <Field disabled={isLoading} name="maxQuantity" type="number" label="* Stock Quantity" component={CustomInput} />
              <CustomCreatableSelect
                defaultValue={values.keywords.map((key) => ({ value: key, label: key }))}
                name="keywords"
                iid="keywords"
                isMulti
                placeholder="Type and press enter"
                label="* Search Keywords"
              />
            </div>
            <Field disabled={isLoading} name="description" rows={4} label="* Description" component={CustomTextarea} />

            <div className="product-form-checks">
              <label htmlFor="featured">
                <input checked={values.isFeatured} id="featured" onChange={(e) => setFieldValue('isFeatured', e.target.checked)} type="checkbox" />
                Show in Featured
              </label>
              <label htmlFor="recommended">
                <input checked={values.isRecommended} id="recommended" onChange={(e) => setFieldValue('isRecommended', e.target.checked)} type="checkbox" />
                Show in Recommended
              </label>
            </div>

            <div className="product-form-gallery">
              <span className="label-input">Gallery Images</span>
              {!isFileLoading && (
                <label className="button button-small button-outline" htmlFor="product-input-file-collection">
                  <input
                    accept="image/png,image/jpeg"
                    disabled={isLoading}
                    hidden
                    id="product-input-file-collection"
                    multiple
                    onChange={(e) => onFileChange(e, { name: 'imageCollection', type: 'multiple' })}
                    type="file"
                  />
                  Choose Images
                </label>
              )}
              <div className="product-form-collection">
                {imageFile.imageCollection.map((image) => (
                  <div className="product-form-collection-image" key={image.id}>
                    <ImageLoader alt="" src={image.url} />
                    <button
                      aria-label="Remove image"
                      className="product-form-delete-image"
                      onClick={() => removeImage({ id: image.id, name: 'imageCollection' })}
                      type="button"
                    >
                      <CloseOutlined />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <button className="button button-cta button-large" disabled={isLoading} type="submit">
              {isLoading ? <LoadingOutlined /> : <CheckOutlined />}
              {isLoading ? 'Saving Product' : 'Save Product'}
            </button>
          </div>

          <div className="product-form-file">
            <span className="label-input">* Thumbnail</span>
            <div className="product-form-image-wrapper">
              {(imageFile.image.url || product.image)
                ? <ImageLoader alt="" className="product-form-image-preview" src={imageFile.image.url || product.image} />
                : <span className="text-subtle">No image selected</span>}
            </div>
            {!isFileLoading && (
              <label className="button button-small button-outline" htmlFor="product-input-file">
                <input
                  accept="image/png,image/jpeg"
                  disabled={isLoading}
                  hidden
                  id="product-input-file"
                  onChange={(e) => onFileChange(e, { name: 'image', type: 'single' })}
                  type="file"
                />
                Choose Thumbnail
              </label>
            )}
          </div>
        </Form>
      )}
    </Formik>
  );
};

ProductForm.propTypes = {
  product: PropType.shape({
    name: PropType.string,
    brand: PropType.string,
    category: PropType.string,
    scale: PropType.string,
    subtitle: PropType.string,
    badge: PropType.string,
    price: PropType.number,
    originalPrice: PropType.number,
    maxQuantity: PropType.number,
    description: PropType.string,
    keywords: PropType.arrayOf(PropType.string),
    imageCollection: PropType.arrayOf(PropType.object),
    specs: PropType.arrayOf(PropType.object),
    image: PropType.string,
    dateAdded: PropType.number,
    isFeatured: PropType.bool,
    isRecommended: PropType.bool
  }).isRequired,
  onSubmit: PropType.func.isRequired,
  isLoading: PropType.bool.isRequired
};

export default ProductForm;
