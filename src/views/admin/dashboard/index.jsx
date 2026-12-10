import {
  AppstoreOutlined, PlusOutlined, StarOutlined, WarningOutlined
} from '@ant-design/icons';
import { ADD_PRODUCT, ADMIN_PRODUCTS } from '@/constants/routes';
import { useCatalog, useDocumentTitle, useScrollTop } from '@/hooks';
import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  useDocumentTitle('Admin Dashboard');
  useScrollTop();
  const products = useCatalog();
  const fullname = useSelector((state) => state.profile.fullname);

  const stats = [
    { label: 'Products', value: products.length, icon: <AppstoreOutlined /> },
    { label: 'Featured', value: products.filter((p) => p.isFeatured).length, icon: <StarOutlined /> },
    { label: 'Low Stock (≤ 5)', value: products.filter((p) => p.maxQuantity <= 5).length, icon: <WarningOutlined /> }
  ];

  return (
    <div className="admin-dashboard">
      <h1 className="admin-title">{`Welcome back${fullname ? `, ${fullname.split(' ')[0]}` : ''}`}</h1>
      <p className="text-subtle">Here&apos;s a quick look at your store.</p>
      <div className="admin-stats">
        {stats.map((stat) => (
          <div className="admin-stat" key={stat.label}>
            <span className="admin-stat-icon">{stat.icon}</span>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
      <div className="admin-dashboard-actions">
        <Link className="button" to={ADMIN_PRODUCTS}>
          <AppstoreOutlined />
          Manage Products
        </Link>
        <Link className="button button-outline" to={ADD_PRODUCT}>
          <PlusOutlined />
          Add Product
        </Link>
      </div>
      <p className="admin-hint">
        Products are stored in memory for this demo: changes reset when the page reloads.
        Edit src/data/products.js to change the default catalog.
      </p>
    </div>
  );
};

export default Dashboard;
