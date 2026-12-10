import { PLACE_ORDER } from '@/constants/constants';

// eslint-disable-next-line import/prefer-default-export
export const placeOrder = (order) => ({
  type: PLACE_ORDER,
  payload: order
});
