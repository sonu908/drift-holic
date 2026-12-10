import { CustomerServiceOutlined, TrophyOutlined } from '@ant-design/icons';
import PropType from 'prop-types';
import React from 'react';
import { ShieldCheckIcon, TruckIcon } from './Icons';

const items = [
  { icon: <ShieldCheckIcon />, lines: ['Genuine', 'Products'] },
  { icon: <TruckIcon />, lines: ['Fast Shipping', 'Across India'] },
  { icon: <CustomerServiceOutlined />, lines: ['Dedicated', 'Support'] },
  { icon: <TrophyOutlined />, lines: ['Trusted by', 'RC Enthusiasts'] }
];

const TrustBar = ({ compact }) => (
  <ul className={`trust-bar ${compact ? 'trust-bar-compact' : ''}`}>
    {items.map((item) => (
      <li className="trust-bar-item" key={item.lines.join(' ')}>
        <span className="trust-bar-icon">{item.icon}</span>
        <span className="trust-bar-text">
          {item.lines[0]}
          <br />
          {item.lines[1]}
        </span>
      </li>
    ))}
  </ul>
);

TrustBar.defaultProps = {
  compact: false
};

TrustBar.propTypes = {
  compact: PropType.bool
};

export default TrustBar;
