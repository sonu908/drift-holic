import { MenuOutlined, SearchOutlined, UserOutlined } from '@ant-design/icons';
import { SearchBar } from '@/components/common';
import categories, { categoryPath } from '@/constants/categories';
import * as ROUTES from '@/constants/routes';
import { closeBasket } from '@/helpers/utils';
import logo from '@/images/logo.jpg';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, NavLink, useLocation } from 'react-router-dom';
import CartButton from './CartButton';
import SideMenu from './SideMenu';
import TopBar from './TopBar';

const CHECKOUT_PATHS = [ROUTES.CHECKOUT_STEP_1, ROUTES.CHECKOUT_STEP_2, ROUTES.CHECKOUT_STEP_3];

const Header = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isScrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isAuth = useSelector((state) => !!state.auth);

  // Close any open panel when the route changes.
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    closeBasket();
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.pageYOffset > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <TopBar />
      <header className={`header ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="header-main container">
          <button
            aria-expanded={isMenuOpen}
            aria-label="Open menu"
            className="header-icon-button"
            onClick={() => setMenuOpen(true)}
            type="button"
          >
            <MenuOutlined />
          </button>
          <Link to={ROUTES.HOME} className="header-logo" aria-label="Drift Holic home">
            <img src={logo} alt="Drift Holic - RC Hobby, Ride, Explore, Enjoy" />
          </Link>
          <div className="header-actions">
            <button
              aria-expanded={isSearchOpen}
              aria-label={isSearchOpen ? 'Close search' : 'Search'}
              className={`header-icon-button ${isSearchOpen ? 'is-active' : ''}`}
              onClick={() => setSearchOpen((open) => !open)}
              type="button"
            >
              <SearchOutlined />
            </button>
            <Link
              aria-label={isAuth ? 'My account' : 'Sign in'}
              className="header-icon-button hide-mobile"
              to={isAuth ? ROUTES.ACCOUNT : ROUTES.SIGNIN}
            >
              <UserOutlined />
            </Link>
            <CartButton disabled={CHECKOUT_PATHS.includes(pathname)} />
          </div>
        </div>
        <nav className="header-nav" aria-label="Main">
          <div className="container header-nav-inner">
            <NavLink exact to={ROUTES.HOME} activeClassName="is-active">Home</NavLink>
            <NavLink exact to={ROUTES.SHOP} activeClassName="is-active">Shop All</NavLink>
            {categories.map((cat) => (
              <NavLink key={cat.slug} to={categoryPath(cat.slug)} activeClassName="is-active">
                {cat.name}
              </NavLink>
            ))}
            <NavLink to={ROUTES.FEATURED_PRODUCTS} activeClassName="is-active">Featured</NavLink>
          </div>
        </nav>
        {isSearchOpen && (
          <div className="header-search">
            <div className="container">
              <SearchBar autoFocus onDone={() => setSearchOpen(false)} />
            </div>
          </div>
        )}
      </header>
      <SideMenu isOpen={isMenuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};

export default Header;
