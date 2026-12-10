import { CustomInput, CustomMobileInput } from '@/components/formik';
import { EXPRESS_SHIPPING_FEE } from '@/constants/site';
import { displayMoney } from '@/helpers/utils';
import { Field, useFormikContext } from 'formik';
import React from 'react';

const SHIPPING_OPTIONS = [
  {
    id: 'standard', isExpress: false, title: 'Standard Delivery', eta: '3 to 7 business days', fee: 0
  },
  {
    id: 'express', isExpress: true, title: 'Express Delivery', eta: '1 to 3 business days', fee: EXPRESS_SHIPPING_FEE
  }
];

const ShippingForm = () => {
  const { values, setFieldValue } = useFormikContext();

  return (
    <>
      <div className="form-grid">
        <Field
          name="fullname"
          type="text"
          label="* Full Name"
          placeholder="Your full name"
          autoComplete="name"
          component={CustomInput}
        />
        <Field
          name="email"
          type="email"
          label="* Email Address"
          placeholder="you@example.com"
          autoComplete="email"
          component={CustomInput}
        />
        <Field
          name="address"
          type="text"
          label="* Shipping Address"
          placeholder="House no., street, city, state, PIN code"
          autoComplete="street-address"
          component={CustomInput}
        />
        <CustomMobileInput name="mobile" defaultValue={values.mobile} label="* Mobile Number" />
      </div>
      <fieldset className="option-group">
        <legend className="label-input">Delivery Option</legend>
        {SHIPPING_OPTIONS.map((option) => (
          <label
            className={`option-card ${values.isExpress === option.isExpress ? 'is-selected' : ''}`}
            htmlFor={`shipping-${option.id}`}
            key={option.id}
          >
            <input
              checked={values.isExpress === option.isExpress}
              id={`shipping-${option.id}`}
              name="isExpress"
              onChange={() => setFieldValue('isExpress', option.isExpress)}
              type="radio"
            />
            <span className="option-card-text">
              <strong>{option.title}</strong>
              <span className="text-subtle">{option.eta}</span>
            </span>
            <strong className="option-card-price">{option.fee ? displayMoney(option.fee) : 'Free'}</strong>
          </label>
        ))}
      </fieldset>
    </>
  );
};

export default ShippingForm;
