import {
  ADD_PRODUCT,
  EDIT_PRODUCT,
  GET_PRODUCTS,
  REMOVE_PRODUCT,
  SEARCH_PRODUCT
} from '@/constants/constants';
import { ADMIN_PRODUCTS } from '@/constants/routes';
import localProducts from '@/data/products';
import { toImageUrl } from '@/helpers/image';
import { displayActionMessage } from '@/helpers/utils';
import { call, put, select } from 'redux-saga/effects';
import { setLoading, setRequestStatus } from '@/redux/actions/miscActions';
import { history } from '@/routers/AppRouter';
import { matchesKeyword } from '@/selectors/selector';
import {
  createProduct, deleteProduct, fetchProducts, updateProduct
} from '@/services/productService';
import { v4 as uuidv4 } from 'uuid';
import {
  addProductSuccess,
  clearSearchState,
  editProductSuccess,
  getProductsSuccess,
  removeProductSuccess,
  searchProductSuccess
} from '../actions/productActions';

// Inventory goes through services/productService: saved in the browser for the
// demo, or sent to the backend API when VITE_API_URL is set. Uploaded images
// are stored as compressed data URLs so they survive a reload.

function* toImageCollection(images = []) {
  const collection = [];
  for (let i = 0; i < images.length; i += 1) {
    const url = images[i].url && !images[i].file ? images[i].url : yield call(toImageUrl, images[i].file);
    collection.push({ id: images[i].id || uuidv4(), url });
  }
  return collection;
}

function* initRequest() {
  yield put(setLoading(true));
  yield put(setRequestStatus(null));
}

function* handleError(e) {
  yield put(setLoading(false));
  yield put(setRequestStatus(e?.message || 'Something went wrong.'));
}

function* handleAction(location, message, status) {
  if (location) yield call(history.push, location);
  yield call(displayActionMessage, message, status);
}

function* ensureCatalogLoaded() {
  const seeded = yield select((s) => s.products.seeded);
  if (!seeded) yield put(getProductsSuccess(localProducts));
}

function* productSaga({ type, payload }) {
  switch (type) {
    case GET_PRODUCTS: {
      try {
        yield initRequest();
        const remote = yield call(fetchProducts);

        if (remote) yield put(getProductsSuccess(remote));
        else yield ensureCatalogLoaded();

        yield put(setRequestStatus(''));
        yield put(setLoading(false));
      } catch (e) {
        yield handleError(e);
      }
      break;
    }

    case ADD_PRODUCT: {
      try {
        yield initRequest();
        yield ensureCatalogLoaded();

        const image = yield call(toImageUrl, payload.image);
        const extra = yield toImageCollection(payload.imageCollection);
        const product = yield call(createProduct, {
          ...payload,
          image,
          imageCollection: [{ id: uuidv4(), url: image }, ...extra]
        });

        yield put(addProductSuccess(product));
        yield handleAction(ADMIN_PRODUCTS, 'Product added', 'success');
        yield put(setLoading(false));
      } catch (e) {
        yield handleError(e);
        yield handleAction(undefined, `Failed to add product: ${e?.message}`, 'error');
      }
      break;
    }

    case EDIT_PRODUCT: {
      try {
        yield initRequest();
        const { options = {} } = payload;
        const updates = { ...payload.updates };

        // Quick edits (price/stock) send no images; leave the gallery untouched.
        if ('image' in updates) {
          updates.image = yield call(toImageUrl, updates.image);
          updates.imageCollection = updates.imageCollection && updates.imageCollection.length > 0
            ? yield toImageCollection(updates.imageCollection)
            : [{ id: uuidv4(), url: updates.image }];
        }

        const saved = yield call(updateProduct, payload.id, updates);
        const { id, ...savedUpdates } = saved;

        yield put(editProductSuccess({ id: id || payload.id, updates: savedUpdates }));
        yield handleAction(options.redirect === false ? undefined : ADMIN_PRODUCTS, options.message || 'Product updated', 'success');
        yield put(setLoading(false));
      } catch (e) {
        yield handleError(e);
        yield handleAction(undefined, `Failed to update product: ${e?.message}`, 'error');
      }
      break;
    }

    case REMOVE_PRODUCT: {
      try {
        yield initRequest();
        yield call(deleteProduct, payload);
        yield put(removeProductSuccess(payload));
        yield put(setLoading(false));
        yield handleAction(undefined, 'Product removed', 'success');
      } catch (e) {
        yield handleError(e);
        yield handleAction(undefined, `Failed to remove product: ${e?.message}`, 'error');
      }
      break;
    }

    case SEARCH_PRODUCT: {
      try {
        yield initRequest();
        yield put(clearSearchState());

        const { seeded, items } = yield select((s) => s.products);
        const catalog = seeded ? items : localProducts;
        const matched = catalog.filter((item) => matchesKeyword(item, payload.searchKey || ''));

        yield put(searchProductSuccess(matched));
        yield put(setRequestStatus(''));
        yield put(setLoading(false));
      } catch (e) {
        yield handleError(e);
      }
      break;
    }

    default: {
      throw new Error(`Unexpected action type ${type}`);
    }
  }
}

export default productSaga;
