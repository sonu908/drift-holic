import { StoreChrome } from '@/components/layout';
import * as ROUTES from '@/constants/routes';
import { createBrowserHistory } from 'history';
import React from 'react';
import {
  Redirect, Route, Router, Switch
} from 'react-router-dom';
import * as view from '@/views';
import AdminRoute from './AdminRoute';
import ClientRoute from './ClientRoute';
import PublicRoute from './PublicRoute';

// history v4 is required by react-router v5.
export const history = createBrowserHistory();

const AppRouter = () => (
  <Router history={history}>
    <Switch>
      {/* Blank page with no store chrome; a payment gateway goes here. */}
      <Route component={view.Payment} exact path={ROUTES.PAYMENT} />
      {/* Admin panel: own layout, separate login. */}
      <Route component={view.AdminLogin} exact path={ROUTES.ADMIN_LOGIN} />
      <Redirect exact from="/admin" to={ROUTES.ADMIN_DASHBOARD} />
      <AdminRoute component={view.Dashboard} exact path={ROUTES.ADMIN_DASHBOARD} />
      <AdminRoute component={view.Products} path={ROUTES.ADMIN_PRODUCTS} />
      <AdminRoute component={view.AddProduct} path={ROUTES.ADD_PRODUCT} />
      <AdminRoute component={view.EditProduct} path={`${ROUTES.EDIT_PRODUCT}/:id`} />
      <Route>
        <StoreChrome>
          <Switch>
            <Route component={view.Search} exact path={ROUTES.SEARCH} />
            <Route component={view.Home} exact path={ROUTES.HOME} />
            <Route component={view.Shop} exact path={ROUTES.SHOP} />
            <Route component={view.Shop} exact path={ROUTES.CATEGORY} />
            <Route component={view.FeaturedProducts} exact path={ROUTES.FEATURED_PRODUCTS} />
            <Route component={view.RecommendedProducts} exact path={ROUTES.RECOMMENDED_PRODUCTS} />
            <Route component={view.Wishlist} exact path={ROUTES.WISHLIST} />
            <Route component={view.ViewProduct} path={ROUTES.VIEW_PRODUCT} />
            <PublicRoute component={view.SignUp} path={ROUTES.SIGNUP} />
            <PublicRoute component={view.SignIn} exact path={ROUTES.SIGNIN} />
            <PublicRoute component={view.ForgotPassword} path={ROUTES.FORGOT_PASSWORD} />
            <ClientRoute component={view.UserAccount} exact path={ROUTES.ACCOUNT} />
            <ClientRoute component={view.EditAccount} exact path={ROUTES.ACCOUNT_EDIT} />
            <Route component={view.CheckOutStep1} path={ROUTES.CHECKOUT_STEP_1} />
            <Route component={view.CheckOutStep2} path={ROUTES.CHECKOUT_STEP_2} />
            <Route component={view.CheckOutStep3} path={ROUTES.CHECKOUT_STEP_3} />
            <PublicRoute component={view.PageNotFound} />
          </Switch>
        </StoreChrome>
      </Route>
    </Switch>
  </Router>
);

export default AppRouter;
