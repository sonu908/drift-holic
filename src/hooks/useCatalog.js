import localProducts from '@/data/products';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProducts } from '@/redux/actions/productActions';

// Returns the product catalog, loading the seed data into the store on first use.
const useCatalog = () => {
  const items = useSelector((state) => state.products.items);
  const dispatch = useDispatch();

  useEffect(() => {
    if (items.length === 0) dispatch(getProducts());
  }, []);

  return items.length > 0 ? items : localProducts;
};

export default useCatalog;
