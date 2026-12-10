import { useField } from 'formik';
import PropType from 'prop-types';
import React from 'react';
import CreatableSelect from 'react-select/creatable';

// Dark theme for react-select to match the store inputs.
const darkStyles = (hasError) => ({
  container: (base) => ({ ...base, marginBottom: '1.6rem' }),
  control: (base, state) => ({
    ...base,
    minHeight: 46,
    background: '#121214',
    borderColor: (hasError && '#ff4d57') || (state.isFocused ? '#e3131b' : '#2c2c30'),
    boxShadow: state.isFocused ? '0 0 0 3px rgba(227, 19, 27, 0.2)' : 'none',
    '&:hover': { borderColor: '#e3131b' }
  }),
  menu: (base) => ({
    ...base, zIndex: 20, background: '#17171a', border: '1px solid #2c2c30'
  }),
  option: (base, state) => ({
    ...base,
    background: (state.isFocused && '#26262b') || 'transparent',
    color: '#f5f5f7',
    cursor: 'pointer'
  }),
  singleValue: (base) => ({ ...base, color: '#f5f5f7' }),
  input: (base) => ({ ...base, color: '#f5f5f7' }),
  placeholder: (base) => ({ ...base, color: '#7d7d86' }),
  multiValue: (base) => ({ ...base, background: '#2a0b0d', border: '1px solid #e3131b' }),
  multiValueLabel: (base) => ({ ...base, color: '#fff' }),
  multiValueRemove: (base) => ({ ...base, color: '#fff', ':hover': { background: '#e3131b' } }),
  indicatorSeparator: (base) => ({ ...base, background: '#2c2c30' })
});

const CustomCreatableSelect = (props) => {
  const [field, meta, helpers] = useField(props);
  const {
    options, defaultValue, label, placeholder, isMulti, type, iid
  } = props;
  const { touched, error } = meta;
  const { setValue, setTouched } = helpers;

  const handleChange = (newValue) => {
    if (Array.isArray(newValue)) {
      setValue(newValue.map((option) => option.value));
    } else {
      setValue(newValue ? newValue.value : '');
    }
  };

  const handleKeyDown = (e) => {
    if (type === 'number') {
      const { key } = e.nativeEvent;
      if (key.length === 1 && /\D/.test(key)) e.preventDefault();
    }
  };

  return (
    <div className="input-group">
      {touched && error ? (
        <span className="label-input label-error">{error}</span>
      ) : (
        <label className="label-input" htmlFor={iid}>{label}</label>
      )}
      <CreatableSelect
        inputId={iid}
        isMulti={isMulti}
        placeholder={placeholder}
        name={field.name}
        onChange={handleChange}
        onBlur={() => setTouched(true)}
        onKeyDown={handleKeyDown}
        defaultValue={defaultValue}
        options={options}
        instanceId={iid}
        styles={darkStyles(touched && error)}
      />
    </div>
  );
};

CustomCreatableSelect.defaultProps = {
  isMulti: false,
  placeholder: '',
  iid: '',
  options: [],
  type: 'string',
  defaultValue: null
};

CustomCreatableSelect.propTypes = {
  options: PropType.arrayOf(PropType.object),
  defaultValue: PropType.oneOfType([
    PropType.object,
    PropType.array
  ]),
  label: PropType.string.isRequired,
  placeholder: PropType.string,
  isMulti: PropType.bool,
  type: PropType.string,
  iid: PropType.string
};

export default CustomCreatableSelect;
