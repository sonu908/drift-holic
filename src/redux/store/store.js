import {
  applyMiddleware,
  compose, createStore
} from 'redux';
import { persistCombineReducers, persistStore } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import createSagaMiddleware from 'redux-saga';
import { setTokenProvider } from '@/services/api';
import rootReducer from '../reducers';
import rootSaga from '../sagas/rootSaga';
import { basketTransform, productsTransform } from './persistTransforms';

const sagaMiddleware = createSagaMiddleware();
const composeEnhancer = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const persistConfig = {
  key: 'driftholic',
  storage,
  whitelist: ['auth', 'adminAuth', 'profile', 'basket', 'checkout', 'wishlist', 'orders', 'products'],
  transforms: [productsTransform, basketTransform]
};

export default () => {
  const store = createStore(
    persistCombineReducers(persistConfig, rootReducer),
    composeEnhancer(applyMiddleware(sagaMiddleware))
  );
  const persistor = persistStore(store);
  sagaMiddleware.run(rootSaga);
  setTokenProvider(() => store.getState().adminAuth?.token || null);
  return { store, persistor };
};
