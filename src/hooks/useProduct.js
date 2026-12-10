import { useMemo } from 'react';
import useCatalog from './useCatalog';

const useProduct = (id) => {
  const catalog = useCatalog();
  const product = useMemo(() => catalog.find((item) => item.id === id), [catalog, id]);

  return { product, error: product ? null : 'Product not found.' };
};

export default useProduct;
