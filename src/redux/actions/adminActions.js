import { ADMIN_LOGIN_SUCCESS, ADMIN_LOGOUT } from '@/constants/constants';

export const adminLoginSuccess = (session) => ({
  type: ADMIN_LOGIN_SUCCESS,
  payload: session
});

export const adminLogout = () => ({
  type: ADMIN_LOGOUT
});
