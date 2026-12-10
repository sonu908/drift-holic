import { ShieldCheckIcon, TruckIcon } from '@/components/common/Icons';
import React from 'react';

const TopBar = () => (
  <div className="topbar">
    <div className="topbar-inner">
      <span className="topbar-item">
        <TruckIcon />
        Free Shipping Across India
      </span>
      <span className="topbar-divider" aria-hidden="true" />
      <span className="topbar-item">
        <ShieldCheckIcon />
        100% Genuine Products
      </span>
    </div>
  </div>
);

export default TopBar;
