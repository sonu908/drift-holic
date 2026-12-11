import {
  AppstoreOutlined, DatabaseOutlined, PlusOutlined, StopOutlined, WarningOutlined
} from '@ant-design/icons';
import { ADD_PRODUCT, ADMIN_PRODUCTS } from '@/constants/routes';
import { LOW_STOCK_THRESHOLD } from '@/constants/site';
import localProducts from '@/data/products';
import { summarizeInventory } from '@/helpers/inventory';
import { displayActionMessage } from '@/helpers/utils';
import { useCatalog, useDocumentTitle, useScrollTop } from '@/hooks';
import React from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { getProductsSuccess } from '@/redux/actions/productActions';
import { isApiEnabled } from '@/services/api';
import { StockAlerts } from '../components';

const Dashboard = () => {
  useDocumentTitle('Admin Dashboard');
  useScrollTop();
  const products = useCatalog();
  const dispatch = useDispatch();
  const summary = summarizeInventory(products);

  const stats = [
    {
      label: 'Total Products', value: summary.totalProducts, icon: <AppstoreOutlined />, to: `${ADMIN_PRODUCTS}?stock=all`
    },
    {
      label: 'Units in Stock', value: summary.unitsInStock, icon: <DatabaseOutlined />, to: `${ADMIN_PRODUCTS}?stock=in`
    },
    {
      label: `Low Stock (≤ ${LOW_STOCK_THRESHOLD})`, value: summary.lowStock, icon: <WarningOutlined />, to: `${ADMIN_PRODUCTS}?stock=low`, tone: summary.lowStock ? 'warn' : ''
    },
    {
      label: 'Out of Stock', value: summary.outOfStock, icon: <StopOutlined />, to: `${ADMIN_PRODUCTS}?stock=out`, tone: summary.outOfStock ? 'danger' : ''
    }
  ];

  const onRestoreCatalog = () => {
    if (!window.confirm('Restore the original demo catalogue? Your product and stock changes will be lost.')) return;
    dispatch(getProductsSuccess(localProducts));
    displayActionMessage('Demo catalogue restored', 'info');
  };

  return (
    <div className="admin-dashboard">
      <h1 className="admin-title">Dashboard</h1>
      <p className="text-subtle">Inventory at a glance.</p>
      <div className="admin-stats">
        {stats.map((stat) => (
          <Link className={`admin-stat ${stat.tone ? `is-${stat.tone}` : ''}`} key={stat.label} to={stat.to}>
            <span className="admin-stat-icon">{stat.icon}</span>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </Link>
        ))}
      </div>
      <StockAlerts products={products} limit={6} />
      <div className="admin-dashboard-actions">
        <Link className="button" to={ADMIN_PRODUCTS}>
          <AppstoreOutlined />
          Manage Inventory
        </Link>
        <Link className="button button-outline" to={ADD_PRODUCT}>
          <PlusOutlined />
          Add Product
        </Link>
      </div>
      {!isApiEnabled && (
        <p className="admin-hint">
          Demo mode: inventory is saved in this browser only.
          {' '}
          <button className="button-link" onClick={onRestoreCatalog} type="button">Restore demo catalogue</button>
        </p>
      )}
    </div>
  );
};

export default Dashboard;
