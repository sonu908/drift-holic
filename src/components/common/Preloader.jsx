import logo from '@/images/logo.jpg';
import React from 'react';

const Preloader = () => (
  <div className="preloader" role="status" aria-label="Loading">
    <img alt="Drift Holic" src={logo} />
    <div className="preloader-bar"><span /></div>
  </div>
);

export default Preloader;
