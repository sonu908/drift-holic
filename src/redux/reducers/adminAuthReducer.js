import { ADMIN_LOGIN_SUCCESS, ADMIN_LOGOUT } from '@/constants/constants';

// Admin session: { token, adminId, isDemo, expiresAt } or null.
export default (state = null, action) => {
  switch (action.type) {
    case ADMIN_LOGIN_SUCCESS:
      return action.payload;
    case ADMIN_LOGOUT:
      return null;
    default:
      return state;
  }
};
