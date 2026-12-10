import { SIGNIN_SUCCESS, SIGNOUT_SUCCESS } from '@/constants/constants';

export default (state = null, action) => {
  switch (action.type) {
    case SIGNIN_SUCCESS:
      return {
        id: action.payload.id,
        role: action.payload.role,
        provider: action.payload.provider
      };
    case SIGNOUT_SUCCESS:
      return null;
    default:
      return state;
  }
};
