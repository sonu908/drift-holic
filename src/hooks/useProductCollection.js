import { useMemo } from 'react';
import useCatalog from './useCatalog';

/**
 * Picks a subset of the catalog.
 * @param {{ featured?: boolean, recommended?: boolean, category?: string,
 *   exclude?: string, limit?: number }} options
 */
const useProductCollection = ({
  featured, recommended, category, exclude, limit
} = {}) => {
  const catalog = useCatalog();

  return useMemo(() => {
    const items = catalog.filter((p) => (!featured || p.isFeatured)
      && (!recommended || p.isRecommended)
      && (!category || p.category === category)
      && (!exclude || p.id !== exclude));

    return limit ? items.slice(0, limit) : items;
  }, [catalog, featured, recommended, category, exclude, limit]);
};

export default useProductCollection;
