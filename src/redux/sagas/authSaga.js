import {
  RESET_PASSWORD,
  SIGNIN,
  SIGNOUT,
  SIGNUP
} from '@/constants/constants';
import { SIGNIN as ROUTE_SIGNIN } from '@/constants/routes';
import { ADMIN_EMAIL } from '@/constants/site';
import defaultAvatar from '@/images/defaultAvatar.jpg';
import defaultBanner from '@/images/community-truck.jpg';
import { call, put } from 'redux-saga/effects';
import { signInSuccess, signOutSuccess } from '@/redux/actions/authActions';
import { clearBasket } from '@/redux/actions/basketActions';
import { resetCheckout } from '@/redux/actions/checkoutActions';
import { resetFilter } from '@/redux/actions/filterActions';
import { setAuthenticating, setAuthStatus } from '@/redux/actions/miscActions';
import { clearProfile, setProfile } from '@/redux/actions/profileActions';
import { history } from '@/routers/AppRouter';

// Local-only authentication: any valid email/password signs in.
// No credentials leave the browser.

function* initRequest() {
  yield put(setAuthenticating());
  yield put(setAuthStatus({}));
}

const capitalizeWords = (str) => str
  .split(' ')
  .filter(Boolean)
  .map((word) => word[0].toUpperCase().concat(word.substring(1)))
  .join(' ');

function* completeSignIn({
  id, fullname, email, role = 'USER'
}) {
  yield put(setProfile({
    fullname,
    avatar: defaultAvatar,
    banner: defaultBanner,
    email,
    address: '',
    mobile: {},
    role,
    dateJoined: Date.now()
  }));
  yield put(signInSuccess({ id, role, provider: 'password' }));
  yield put(setAuthStatus({
    success: true,
    type: 'auth',
    isError: false,
    message: 'Successfully signed in. Redirecting...'
  }));
  yield put(setAuthenticating(false));
}

function* authSaga({ type, payload }) {
  switch (type) {
    case SIGNIN: {
      yield initRequest();
      const email = payload.email.trim().toLowerCase();
      const namePart = email.split('@')[0] || 'Racer';

      yield completeSignIn({
        id: `user-${email}`,
        fullname: capitalizeWords(namePart.replace(/[._-]+/g, ' ')),
        email,
        role: email === ADMIN_EMAIL ? 'ADMIN' : 'USER'
      });
      break;
    }

    case SIGNUP: {
      yield initRequest();
      yield completeSignIn({
        id: `user-${payload.email}`,
        fullname: capitalizeWords(payload.fullname),
        email: payload.email,
        role: 'USER'
      });
      break;
    }

    case SIGNOUT: {
      yield initRequest();
      yield put(clearBasket());
      yield put(clearProfile());
      yield put(resetFilter());
      yield put(resetCheckout());
      yield put(signOutSuccess());
      yield put(setAuthenticating(false));
      yield call(history.push, ROUTE_SIGNIN);
      break;
    }

    case RESET_PASSWORD: {
      yield initRequest();
      yield put(setAuthStatus({
        success: true,
        type: 'reset',
        message: 'If an account exists for that email, a reset link is on its way.'
      }));
      yield put(setAuthenticating(false));
      break;
    }

    default: {
      throw new Error(`Unexpected action type ${type}`);
    }
  }
}

export default authSaga;
