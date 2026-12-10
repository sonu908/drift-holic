import { Basket } from '@/components/basket';
import PropType from 'prop-types';
import React from 'react';
import { useSelector } from 'react-redux';
import BottomNav from './BottomNav';
import Footer from './Footer';
import Header from './Header';

// Storefront frame (header, cart drawer, footer, mobile nav).
// Admins get the admin layout from AdminRoute instead.
const StoreChrome = ({ children }) => {
  const isAdmin = useSelector((state) => state.auth?.role === 'ADMIN');

  if (isAdmin) return children;

  return (
    <div className="store">
      <Header />
      <Basket />
      <div className="store-body">{children}</div>
      <Footer />
      <BottomNav />
    </div>
  );
};

StoreChrome.propTypes = {
  children: PropType.node.isRequired
};

export default StoreChrome;
