import {
  AppstoreOutlined, HeartOutlined, HomeFilled, UserOutlined
} from '@ant-design/icons';
import * as ROUTES from '@/constants/routes';
import React from 'react';
import { useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import CartButton from './CartButton';

const isShopActive = (match, location) => !!match || location.pathname.startsWith('/category/');

const BottomNav = () => {
  const { isAuth, wishlistCount } = useSelector((state) => ({
    isAuth: !!state.auth,
    wishlistCount: state.wishlist.length
  }));

  return (
    <nav className="bottom-nav" aria-label="Quick navigation">
      <NavLink exact to={ROUTES.HOME} className="bottom-nav-item" activeClassName="is-active">
        <HomeFilled />
        <span className="bottom-nav-label">Home</span>
      </NavLink>
      <NavLink to={ROUTES.SHOP} isActive={isShopActive} className="bottom-nav-item" activeClassName="is-active">
        <AppstoreOutlined />
        <span className="bottom-nav-label">Shop</span>
      </NavLink>
      <NavLink to={ROUTES.WISHLIST} className="bottom-nav-item" activeClassName="is-active">
        <span className="icon-badge-wrap">
          <HeartOutlined />
          {wishlistCount > 0 && <span className="icon-badge" aria-hidden="true">{wishlistCount}</span>}
        </span>
        <span className="bottom-nav-label">Wishlist</span>
      </NavLink>
      <NavLink
        to={isAuth ? ROUTES.ACCOUNT : ROUTES.SIGNIN}
        className="bottom-nav-item"
        activeClassName="is-active"
      >
        <UserOutlined />
        <span className="bottom-nav-label">Account</span>
      </NavLink>
      <CartButton className="bottom-nav-item" label="Cart" />
    </nav>
  );
};

export default BottomNav;
