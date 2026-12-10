import { useCallback, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import {
  resetFilters,
  syncFiltersFromUrl,
} from '../features/filters/filtersSlice';
import { fetchProducts } from '../features/products/productsSlice';

/**
 * Syncs product filter state (search, category, sort, price range) with URL
 * search params and triggers deduplicated product fetches.
 */
export function useProductFilters() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const lastKeyRef = useRef('');

  const filters = useSelector((state) => state.filters);
  const { limit } = useSelector((state) => state.products);

  const q = searchParams.get('q') || '';
  const category = searchParams.get('category') || 'all';
  const sortBy = searchParams.get('sortBy') || '';
  const order = searchParams.get('order') || 'asc';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';

  useEffect(() => {
    dispatch(
      syncFiltersFromUrl({ q, category, sortBy, order, minPrice, maxPrice })
    );
  }, [dispatch, q, category, sortBy, order, minPrice, maxPrice]);

  useEffect(() => {
    const requestKey = `${q}|${category}|${sortBy}|${order}`;
    if (lastKeyRef.current === requestKey) return;
    lastKeyRef.current = requestKey;
    dispatch(fetchProducts({ q, category, sortBy, order, limit, skip: 0 }));
  }, [dispatch, q, category, sortBy, order, limit]);

  const updateParams = useCallback(
    (patch) => {
      const next = new URLSearchParams(searchParams);
      Object.entries(patch).forEach(([key, val]) => {
        if (val === '' || val === null || val === undefined || val === 'all') {
          next.delete(key);
        } else {
          next.set(key, String(val));
        }
      });
      setSearchParams(next, { replace: true });
    },
    [searchParams, setSearchParams]
  );

  const retryFetch = useCallback(() => {
    dispatch(fetchProducts({ q, category, sortBy, order, limit, skip: 0 }));
  }, [dispatch, q, category, sortBy, order, limit]);

  const clearAllFilters = useCallback(() => {
    dispatch(resetFilters());
    setSearchParams({}, { replace: true });
  }, [dispatch, setSearchParams]);

  return {
    filters,
    updateParams,
    retryFetch,
    clearAllFilters,
  };
}
