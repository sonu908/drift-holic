import {
  ADD_QTY_ITEM, ADD_TO_BASKET,
  CLEAR_BASKET,
  MINUS_QTY_ITEM, REMOVE_FROM_BASKET, SYNC_BASKET
} from '@/constants/constants';

const changeQty = (state, id, delta) => state.map((product) => {
  if (product.id !== id) return product;

  const quantity = Math.min(Math.max(product.quantity + delta, 1), product.maxQuantity);
  return { ...product, quantity };
});

// Applies inventory changes to cart items: drops deleted or sold-out products,
// caps quantities at the stock level and refreshes name, price and image.
const syncWithCatalog = (state, catalog) => {
  const byId = new Map(catalog.map((product) => [product.id, product]));
  let changed = false;
  const next = [];

  state.forEach((item) => {
    const product = byId.get(item.id);
    if (!product || product.maxQuantity <= 0) {
      changed = true;
      return;
    }
    const quantity = Math.min(item.quantity, product.maxQuantity);
    const synced = {
      ...item,
      name: product.name,
      price: product.price,
      image: product.image,
      maxQuantity: product.maxQuantity,
      quantity
    };
    if (['name', 'price', 'image', 'maxQuantity', 'quantity'].some((key) => synced[key] !== item[key])) changed = true;
    next.push(synced);
  });

  return changed ? next : state;
};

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
    case SYNC_BASKET:
      return syncWithCatalog(state, action.payload);
    default:
      return state;
  }
};
