import { PLACE_ORDER } from '@/constants/constants';

export default (state = [], action) => {
  switch (action.type) {
    case PLACE_ORDER:
      return [action.payload, ...state];
    default:
      return state;
  }
};
