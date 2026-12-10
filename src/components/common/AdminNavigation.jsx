import { ADMIN_DASHBOARD } from '@/constants/routes';
import logo from '@/images/logo.jpg';
import React from 'react';
import { Link } from 'react-router-dom';
import UserAvatar from '@/views/account/components/UserAvatar';

const AdminNavigation = () => (
  <nav className="admin-nav">
    <Link to={ADMIN_DASHBOARD} className="admin-nav-logo">
      <img alt="Drift Holic" src={logo} />
      <span>Admin Panel</span>
    </Link>
    <UserAvatar />
  </nav>
);

export default AdminNavigation;
