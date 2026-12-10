import { CLEAR_WISHLIST, TOGGLE_WISHLIST } from '@/constants/constants';

export const toggleWishlist = (id) => ({
  type: TOGGLE_WISHLIST,
  payload: id
});

export const clearWishlist = () => ({
  type: CLEAR_WISHLIST
});
