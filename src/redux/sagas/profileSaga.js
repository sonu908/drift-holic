import { UPDATE_EMAIL, UPDATE_PROFILE } from '@/constants/constants';
import { ACCOUNT } from '@/constants/routes';
import { displayActionMessage } from '@/helpers/utils';
import { call, put } from 'redux-saga/effects';
import { history } from '@/routers/AppRouter';
import { setLoading } from '../actions/miscActions';
import { updateProfileSuccess } from '../actions/profileActions';

const readFileAsDataUrl = (file) => new Promise((resolve) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.readAsDataURL(file);
});

function* profileSaga({ type, payload }) {
  switch (type) {
    case UPDATE_EMAIL: {
      yield put(setLoading(false));
      yield call(history.push, ACCOUNT);
      yield call(displayActionMessage, 'Email Updated Successfully!', 'success');
      break;
    }

    case UPDATE_PROFILE: {
      try {
        const { avatarFile, bannerFile } = payload.files;
        yield put(setLoading(true));

        const bannerURL = bannerFile
          ? yield call(readFileAsDataUrl, bannerFile)
          : payload.updates.banner;
        const avatarURL = avatarFile
          ? yield call(readFileAsDataUrl, avatarFile)
          : payload.updates.avatar;

        yield put(updateProfileSuccess({
          ...payload.updates,
          avatar: avatarURL,
          banner: bannerURL
        }));

        yield put(setLoading(false));
        yield call(history.push, ACCOUNT);
        yield call(displayActionMessage, 'Profile Updated Successfully!', 'success');
      } catch (e) {
        yield put(setLoading(false));
        yield call(displayActionMessage, `:( Failed to update profile. ${e?.message || ''}`, 'error');
      }
      break;
    }

    default: {
      throw new Error('Unexpected action type.');
    }
  }
}

export default profileSaga;
