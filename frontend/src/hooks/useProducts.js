import { useEffect, useMemo, useState } from 'react';
import { fetchProducts } from '../services/productService.js';

export const useProducts = () => {
  const [category, setCategory] = useState('all');
  const [products, setProducts] = useState([]);
  const [nextCursor, setNextCursor] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const queryCategory = useMemo(() => (category === 'all' ? '' : category), [category]);

  const loadProducts = async ({ cursor = null, reset = false } = {}) => {
    if (loading) return;
    setLoading(true);
    setError(null);

    try {
      const response = await fetchProducts({ category: queryCategory, cursor, limit: 24 });
      const newProducts = response.products;

      setProducts((prev) => {
        const merged = reset ? newProducts : [...prev, ...newProducts];
        const existingIds = new Set();
        return merged.filter((product) => {
          if (existingIds.has(product._id)) return false;
          existingIds.add(product._id);
          return true;
        });
      });

      setNextCursor(response.nextCursor);
      setHasMore(response.hasMore);
    } catch (err) {
      setError(err.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setProducts([]);
    setNextCursor(null);
    setHasMore(true);
    loadProducts({ cursor: null, reset: true });
  }, [queryCategory]);

  return {
    category,
    setCategory,
    products,
    nextCursor,
    hasMore,
    loading,
    error,
    loadMore: () => {
      if (!nextCursor || loading) return;
      loadProducts({ cursor: nextCursor });
    },
  };
};
