import { AdminNavigation, AdminSideBar } from '@/components/common';
import { ADMIN_LOGIN } from '@/constants/routes';
import { isSessionValid } from '@/services/adminAuthService';
import PropType from 'prop-types';
import React from 'react';
import { useSelector } from 'react-redux';
import { Redirect, Route } from 'react-router-dom';

// Admin pages: need a valid admin session, otherwise go to the admin login.
const AdminRoute = ({ component: Component, ...rest }) => {
  const session = useSelector((state) => state.adminAuth);

  return (
    <Route
      {...rest}
      render={(props) => (isSessionValid(session) ? (
        <>
          <AdminNavigation />
          <div className="admin-layout">
            <AdminSideBar />
            <main className="admin-main">
              <Component {...props} />
            </main>
          </div>
        </>
      ) : (
        <Redirect to={{ pathname: ADMIN_LOGIN, state: { from: props.location } }} />
      ))}
    />
  );
};

AdminRoute.propTypes = {
  component: PropType.func.isRequired
};

export default AdminRoute;
