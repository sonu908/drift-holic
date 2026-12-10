import { CLEAR_WISHLIST, TOGGLE_WISHLIST } from '@/constants/constants';

// Stores product ids only; product details are resolved from the catalog.
export default (state = [], action) => {
  switch (action.type) {
    case TOGGLE_WISHLIST:
      return state.includes(action.payload)
        ? state.filter((id) => id !== action.payload)
        : [action.payload, ...state];
    case CLEAR_WISHLIST:
      return [];
    default:
      return state;
  }
};
