import { displayActionMessage } from '@/helpers/utils';
import { useDispatch, useSelector } from 'react-redux';
import { toggleWishlist } from '@/redux/actions/wishlistActions';

const useWishlist = () => {
  const wishlist = useSelector((state) => state.wishlist);
  const dispatch = useDispatch();

  const isWishlisted = (id) => wishlist.includes(id);

  const toggle = (product) => {
    const wasListed = isWishlisted(product.id);
    dispatch(toggleWishlist(product.id));
    displayActionMessage(
      wasListed ? 'Removed from wishlist' : 'Saved to wishlist',
      wasListed ? 'info' : 'success'
    );
  };

  return { wishlist, isWishlisted, toggleWishlist: toggle };
};

export default useWishlist;
