import { SIGNIN, SIGNUP } from '@/constants/routes';
import PropType from 'prop-types';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect, Route } from 'react-router-dom';

// Public pages. Signed-in customers skip the sign-in and sign-up pages.
const PublicRoute = ({
  isAuth, component: Component, path, ...rest
}) => (
  <Route
    {...rest}
    render={(props) => {
      const { from } = props.location.state || { from: { pathname: '/' } };

      if (isAuth && (path === SIGNIN || path === SIGNUP)) {
        return <Redirect to={from} />;
      }

      return (
        <main className="content">
          <Component {...props} />
        </main>
      );
    }}
  />
);

PublicRoute.defaultProps = {
  isAuth: false,
  path: '/'
};

PublicRoute.propTypes = {
  isAuth: PropType.bool,
  component: PropType.func.isRequired,
  path: PropType.string
};

const mapStateToProps = ({ auth }) => ({
  isAuth: !!auth
});

export default connect(mapStateToProps)(PublicRoute);
