import {
  ADD_PRODUCT,
  EDIT_PRODUCT,
  GET_PRODUCTS,
  REMOVE_PRODUCT,
  SEARCH_PRODUCT
} from '@/constants/constants';
import { ADMIN_PRODUCTS } from '@/constants/routes';
import localProducts from '@/data/products';
import { displayActionMessage } from '@/helpers/utils';
import { call, put, select } from 'redux-saga/effects';
import { setLoading, setRequestStatus } from '@/redux/actions/miscActions';
import { history } from '@/routers/AppRouter';
import { matchesKeyword } from '@/selectors/selector';
import { v4 as uuidv4 } from 'uuid';
import {
  addProductSuccess,
  clearSearchState,
  editProductSuccess,
  getProductsSuccess,
  removeProductSuccess,
  searchProductSuccess
} from '../actions/productActions';

// Products live in memory (seeded from src/data/products.js). Uploaded images
// become object URLs, so admin changes last until the page is reloaded.

const toImageUrl = (fileOrUrl) => {
  if (!fileOrUrl) return '';
  if (typeof fileOrUrl === 'string') return fileOrUrl;
  return URL.createObjectURL(fileOrUrl);
};

const toImageCollection = (images = []) => images.map((img) => ({
  id: img.id || uuidv4(),
  url: img.url || toImageUrl(img.file)
}));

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

function* getCatalog() {
  const state = yield select();
  return state.products.items.length > 0 ? state.products.items : localProducts;
}

function* productSaga({ type, payload }) {
  switch (type) {
    case GET_PRODUCTS: {
      try {
        yield initRequest();
        const state = yield select();

        if (state.products.items.length === 0) {
          yield put(getProductsSuccess(localProducts));
        }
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
        // Make sure the seeded catalog is loaded before adding to it.
        const catalog = yield getCatalog();
        const current = yield select((s) => s.products.items);
        if (current.length === 0) yield put(getProductsSuccess(catalog));

        const id = uuidv4();
        const image = toImageUrl(payload.image);

        yield put(addProductSuccess({
          ...payload,
          id,
          image,
          imageCollection: [{ id: uuidv4(), url: image }, ...toImageCollection(payload.imageCollection)]
        }));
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

        const { image, imageCollection } = payload.updates;
        const updates = { ...payload.updates };

        if (image && typeof image === 'object') {
          updates.image = toImageUrl(image);
        }

        updates.imageCollection = imageCollection && imageCollection.length > 0
          ? toImageCollection(imageCollection)
          : [{ id: uuidv4(), url: updates.image }];

        yield put(editProductSuccess({ id: payload.id, updates }));
        yield handleAction(ADMIN_PRODUCTS, 'Product updated', 'success');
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

        const catalog = yield getCatalog();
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
