import { displayActionMessage, openBasket } from '@/helpers/utils';
import { useDispatch, useSelector } from 'react-redux';
import { addToBasket as dispatchAddToBasket, removeFromBasket } from '@/redux/actions/basketActions';

const useBasket = () => {
  const basket = useSelector((state) => state.basket);
  const dispatch = useDispatch();

  const isItemOnBasket = (id) => basket.some((item) => item.id === id);

  const addToBasket = (product) => {
    if (isItemOnBasket(product.id)) {
      openBasket();
      return;
    }
    dispatch(dispatchAddToBasket({ ...product, quantity: 1 }));
    displayActionMessage(`${product.name} added to cart`, 'success');
  };

  const removeItem = (id) => {
    dispatch(removeFromBasket(id));
    displayActionMessage('Item removed from cart', 'info');
  };

  // Toggle helper used by compact buttons (add, or remove when already in cart).
  const toggleBasketItem = (product) => {
    if (isItemOnBasket(product.id)) removeItem(product.id);
    else addToBasket(product);
  };

  return {
    basket, isItemOnBasket, addToBasket, removeItem, toggleBasketItem
  };
};

export default useBasket;
