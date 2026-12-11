import { LogoutOutlined } from '@ant-design/icons';
import { ADMIN_DASHBOARD, ADMIN_LOGIN } from '@/constants/routes';
import { displayActionMessage } from '@/helpers/utils';
import logo from '@/images/logo.jpg';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useHistory } from 'react-router-dom';
import { adminLogout } from '@/redux/actions/adminActions';
import { logoutAdmin } from '@/services/adminAuthService';

const AdminNavigation = () => {
  const session = useSelector((state) => state.adminAuth);
  const dispatch = useDispatch();
  const history = useHistory();

  const onLogout = async () => {
    await logoutAdmin();
    dispatch(adminLogout());
    history.replace(ADMIN_LOGIN);
    displayActionMessage('Logged out of the admin panel', 'info');
  };

  return (
    <nav className="admin-nav">
      <Link to={ADMIN_DASHBOARD} className="admin-nav-logo">
        <img alt="Drift Holic" src={logo} />
        <span>Admin Panel</span>
      </Link>
      <div className="admin-nav-actions">
        {session?.isDemo && <span className="admin-demo-badge">Demo login</span>}
        <button className="button button-small button-outline" onClick={onLogout} type="button">
          <LogoutOutlined />
          Logout
        </button>
      </div>
    </nav>
  );
};

export default AdminNavigation;
