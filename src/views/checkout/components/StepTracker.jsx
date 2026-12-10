import { CheckOutlined } from '@ant-design/icons';
import PropType from 'prop-types';
import React from 'react';

const STEPS = ['Order Summary', 'Shipping', 'Payment'];

const StepTracker = ({ current }) => (
  <ol className="step-tracker">
    {STEPS.map((label, i) => {
      const step = i + 1;
      const state = (step === current && 'is-active') || (step < current && 'is-done') || '';
      return (
        <li className={`step-tracker-item ${state}`} key={label} aria-current={step === current ? 'step' : undefined}>
          <span className="step-tracker-num">{step < current ? <CheckOutlined /> : step}</span>
          <span className="step-tracker-label">{label}</span>
        </li>
      );
    })}
  </ol>
);

StepTracker.propTypes = {
  current: PropType.number.isRequired
};

export default StepTracker;
