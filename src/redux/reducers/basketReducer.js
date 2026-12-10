import {
  ADD_QTY_ITEM, ADD_TO_BASKET,
  CLEAR_BASKET,
  MINUS_QTY_ITEM, REMOVE_FROM_BASKET
} from '@/constants/constants';

const changeQty = (state, id, delta) => state.map((product) => {
  if (product.id !== id) return product;

  const quantity = Math.min(Math.max(product.quantity + delta, 1), product.maxQuantity);
  return { ...product, quantity };
});

export default (state = [], action) => {
  switch (action.type) {
    case ADD_TO_BASKET:
      return state.some((product) => product.id === action.payload.id)
        ? state
        : [{ ...action.payload, quantity: action.payload.quantity || 1 }, ...state];
    case REMOVE_FROM_BASKET:
      return state.filter((product) => product.id !== action.payload);
    case CLEAR_BASKET:
      return [];
    case ADD_QTY_ITEM:
      return changeQty(state, action.payload, 1);
    case MINUS_QTY_ITEM:
      return changeQty(state, action.payload, -1);
    default:
      return state;
  }
};
