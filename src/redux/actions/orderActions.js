import { PLACE_ORDER } from '@/constants/constants';

export const placeOrder = (order) => ({
  type: PLACE_ORDER,
  payload: order
});
