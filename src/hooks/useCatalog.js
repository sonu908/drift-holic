import localProducts from '@/data/products';
import { isApiEnabled } from '@/services/api';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProducts } from '@/redux/actions/productActions';

let requestedThisSession = false;

// Returns the live product catalogue (including admin inventory changes).
// Loads it on first use: from the API when configured, otherwise the seed data.
const useCatalog = () => {
  const { items, seeded } = useSelector((state) => state.products);
  const dispatch = useDispatch();

  useEffect(() => {
    if ((!seeded || isApiEnabled) && !requestedThisSession) {
      requestedThisSession = true;
      dispatch(getProducts());
    }
  }, []);

  return seeded ? items : localProducts;
};

export default useCatalog;
