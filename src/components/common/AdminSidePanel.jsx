import {
  AppstoreOutlined, DashboardOutlined, PlusOutlined, ShopOutlined
} from '@ant-design/icons';
import { ADD_PRODUCT, ADMIN_DASHBOARD, ADMIN_PRODUCTS } from '@/constants/routes';
import React from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: ADMIN_DASHBOARD, label: 'Dashboard', icon: <DashboardOutlined /> },
  { to: ADMIN_PRODUCTS, label: 'Inventory', icon: <AppstoreOutlined /> },
  { to: ADD_PRODUCT, label: 'Add Product', icon: <PlusOutlined /> }
];

const AdminSidePanel = () => (
  <aside className="admin-sidebar">
    {links.map((link) => (
      <NavLink
        key={link.to}
        activeClassName="is-active"
        className="admin-sidebar-link"
        to={link.to}
      >
        {link.icon}
        <span>{link.label}</span>
      </NavLink>
    ))}
    <a className="admin-sidebar-link" href="/" target="_blank" rel="noopener noreferrer">
      <ShopOutlined />
      <span>View Store</span>
    </a>
  </aside>
);

export default AdminSidePanel;
