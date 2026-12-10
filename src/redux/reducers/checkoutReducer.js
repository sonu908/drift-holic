import { RESET_CHECKOUT, SET_CHECKOUT_SHIPPING_DETAILS } from '@/constants/constants';

const defaultState = {
  shipping: {}
};

export default (state = defaultState, action) => {
  switch (action.type) {
    case SET_CHECKOUT_SHIPPING_DETAILS:
      return {
        ...state,
        shipping: action.payload
      };
    case RESET_CHECKOUT:
      return defaultState;
    default:
      return state;
  }
};
