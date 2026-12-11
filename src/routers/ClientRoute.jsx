import { SIGNIN } from '@/constants/routes';
import PropType from 'prop-types';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect, Route } from 'react-router-dom';

// Customer-only pages (account). Sends guests to sign in, then back here.
const ClientRoute = ({ isAuth, component: Component, ...rest }) => (
  <Route
    {...rest}
    component={(props) => (isAuth ? (
      <main className="content">
        <Component {...props} />
      </main>
    ) : (
      <Redirect to={{ pathname: SIGNIN, state: { from: props.location } }} />
    ))}
  />
);

ClientRoute.defaultProps = {
  isAuth: false
};

ClientRoute.propTypes = {
  isAuth: PropType.bool,
  component: PropType.func.isRequired
};

const mapStateToProps = ({ auth }) => ({
  isAuth: !!auth
});

export default connect(mapStateToProps)(ClientRoute);
