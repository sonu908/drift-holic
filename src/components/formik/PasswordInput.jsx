import { EyeInvisibleOutlined, EyeOutlined } from '@ant-design/icons';
import PropType from 'prop-types';
import React, { useState } from 'react';

// Formik password field with a show/hide toggle.
const PasswordInput = ({
  field, form: { touched, errors }, label, ...props
}) => {
  const [isVisible, setVisible] = useState(false);
  const hasError = touched[field.name] && errors[field.name];

  return (
    <div className="input-group">
      {hasError ? (
        <span className="label-input label-error">{errors[field.name]}</span>
      ) : (
        <label className="label-input" htmlFor={field.name}>{label}</label>
      )}
      <div className="input-password">
        <input
          id={field.name}
          className={`input-form ${hasError ? 'input-error' : ''}`}
          {...field}
          {...props}
          type={isVisible ? 'text' : 'password'}
        />
        <button
          aria-label={isVisible ? 'Hide password' : 'Show password'}
          aria-pressed={isVisible}
          className="input-password-toggle"
          onClick={() => setVisible((v) => !v)}
          type="button"
        >
          {isVisible ? <EyeInvisibleOutlined /> : <EyeOutlined />}
        </button>
      </div>
    </div>
  );
};

PasswordInput.propTypes = {
  label: PropType.string.isRequired,
  field: PropType.object.isRequired,
  form: PropType.object.isRequired
};

export default PasswordInput;
