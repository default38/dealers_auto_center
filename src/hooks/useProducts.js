import { useState, useEffect, useCallback, useRef } from 'react';

const API_PATH = '/data/vehicles.json';

export const useProducts = (searchTerm = '', activeCategory = 'all', initialLimit = 8) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  
  const lastSearchRef = useRef(searchTerm);
  const lastCategoryRef = useRef(activeCategory);

  const fetchData = useCallback(async (isAppending = false) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_PATH);
      if (!response.ok) throw new Error('Data service unavailable.');
      const data = await response.json();
      
      let filtered = data.products;

      if (activeCategory && typeof activeCategory === 'string' && activeCategory !== 'all') {
        filtered = filtered.filter(p => 
          p.category && typeof p.category === 'string' && 
          p.category.toLowerCase() === activeCategory.toLowerCase()
        );
      }

      if (searchTerm && typeof searchTerm === 'string') {
        const query = searchTerm.toLowerCase();
        filtered = filtered.filter(p => 
          (p.title && p.title.toLowerCase().includes(query)) || 
          (p.brand && p.brand.toLowerCase().includes(query)) ||
          (p.category && p.category.toLowerCase().includes(query))
        );
      }

      const targetPage = isAppending ? page : 1;
      const start = 0;
      const end = targetPage * initialLimit;
      const slicedData = filtered.slice(start, end);
      
      setProducts(slicedData);
      setTotal(filtered.length);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, activeCategory, page, initialLimit]);

  useEffect(() => {
    if (lastSearchRef.current !== searchTerm || lastCategoryRef.current !== activeCategory) {
      setPage(1);
      lastSearchRef.current = searchTerm;
      lastCategoryRef.current = activeCategory;
    }
  }, [searchTerm, activeCategory]);

  useEffect(() => {
    fetchData(page > 1);
  }, [fetchData, page]);

  const loadMore = () => {
    if (products.length < total) {
      setPage(prev => prev + 1);
    }
  };

  return { 
    products, 
    loading, 
    error, 
    total, 
    hasMore: products.length < total,
    loadMore
  };
};
