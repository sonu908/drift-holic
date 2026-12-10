import {
  CloseOutlined, HeartOutlined, LogoutOutlined, RightOutlined, UserOutlined
} from '@ant-design/icons';
import categories, { categoryPath } from '@/constants/categories';
import * as ROUTES from '@/constants/routes';
import logo from '@/images/logo.jpg';
import PropType from 'prop-types';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink } from 'react-router-dom';
import { signOut } from '@/redux/actions/authActions';

const SideMenu = ({ isOpen, onClose }) => {
  const { isAuth, fullname } = useSelector((state) => ({
    isAuth: !!state.auth,
    fullname: state.profile.fullname
  }));
  const dispatch = useDispatch();

  useEffect(() => {
    if (!isOpen) return undefined;

    const onKeyDown = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('is-menu-open');
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('is-menu-open');
    };
  }, [isOpen]);

  const link = (to, label, exact = false) => (
    <NavLink className="side-menu-link" activeClassName="is-active" exact={exact} to={to}>
      {label}
      <RightOutlined />
    </NavLink>
  );

  return (
    <div className={`side-menu ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
      <div className="side-menu-overlay" onClick={onClose} role="presentation" />
      <aside className="side-menu-panel" aria-label="Site menu">
        <div className="side-menu-header">
          <img src={logo} alt="Drift Holic" />
          <button aria-label="Close menu" className="header-icon-button" onClick={onClose} type="button">
            <CloseOutlined />
          </button>
        </div>

        {isAuth ? (
          <Link className="side-menu-user" to={ROUTES.ACCOUNT}>
            <UserOutlined />
            <span>
              <small>Welcome back</small>
              {fullname || 'Racer'}
            </span>
          </Link>
        ) : (
          <div className="side-menu-auth">
            <Link className="button button-small" to={ROUTES.SIGNIN}>Sign In</Link>
            <Link className="button button-small button-outline" to={ROUTES.SIGNUP}>Create Account</Link>
          </div>
        )}

        <nav className="side-menu-nav" aria-label="Mobile">
          {link(ROUTES.HOME, 'Home', true)}
          {link(ROUTES.SHOP, 'Shop All', true)}
          {link(ROUTES.FEATURED_PRODUCTS, 'Featured Products')}
          {link(ROUTES.RECOMMENDED_PRODUCTS, 'Recommended')}

          <h6 className="side-menu-heading">Categories</h6>
          {categories.map((cat) => (
            <React.Fragment key={cat.slug}>{link(categoryPath(cat.slug), cat.name)}</React.Fragment>
          ))}

          <h6 className="side-menu-heading">My Garage</h6>
          <NavLink className="side-menu-link" activeClassName="is-active" to={ROUTES.WISHLIST}>
            <span><HeartOutlined /> Wishlist</span>
            <RightOutlined />
          </NavLink>
          {isAuth && (
            <>
              <NavLink className="side-menu-link" activeClassName="is-active" exact to={ROUTES.ACCOUNT}>
                <span><UserOutlined /> My Account</span>
                <RightOutlined />
              </NavLink>
              <button className="side-menu-link" onClick={() => dispatch(signOut())} type="button">
                <span><LogoutOutlined /> Sign Out</span>
              </button>
            </>
          )}
        </nav>
      </aside>
    </div>
  );
};

SideMenu.propTypes = {
  isOpen: PropType.bool.isRequired,
  onClose: PropType.func.isRequired
};

export default SideMenu;
