import adminAuthReducer from './adminAuthReducer';
import authReducer from './authReducer';
import basketReducer from './basketReducer';
import checkoutReducer from './checkoutReducer';
import filterReducer from './filterReducer';
import miscReducer from './miscReducer';
import orderReducer from './orderReducer';
import productReducer from './productReducer';
import profileReducer from './profileReducer';
import wishlistReducer from './wishlistReducer';

const rootReducer = {
  products: productReducer,
  basket: basketReducer,
  wishlist: wishlistReducer,
  orders: orderReducer,
  auth: authReducer,
  adminAuth: adminAuthReducer,
  profile: profileReducer,
  filter: filterReducer,
  checkout: checkoutReducer,
  app: miscReducer
};

export default rootReducer;
