import logo from '@/images/logo.jpg';
import PropType from 'prop-types';
import React from 'react';

const AuthLayout = ({ title, subtitle, children, footer }) => (
  <div className="auth">
    <div className="auth-card">
      <img className="auth-logo" src={logo} alt="Drift Holic" />
      <h1 className="auth-title">{title}</h1>
      {subtitle && <p className="auth-subtitle">{subtitle}</p>}
      {children}
    </div>
    {footer && <div className="auth-footer">{footer}</div>}
  </div>
);

AuthLayout.defaultProps = {
  subtitle: '',
  footer: null
};

AuthLayout.propTypes = {
  title: PropType.string.isRequired,
  subtitle: PropType.string,
  children: PropType.node.isRequired,
  footer: PropType.node
};

export default AuthLayout;
