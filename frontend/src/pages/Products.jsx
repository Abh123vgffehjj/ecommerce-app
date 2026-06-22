import { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PackageSearch } from 'lucide-react';
import * as productService from '../services/productService';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';
import Pagination from '../components/Pagination';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';

const Products = () => {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [meta, setMeta] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const search = params.get('search') || '';
  const category = params.get('category') || '';
  const sort = params.get('sort') || '-createdAt';
  const page = Number(params.get('page')) || 1;

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const query = { page, limit: 12, sort };
      if (search) query.search = search;
      if (category) query.category = category;
      const res = await productService.getProducts(query);
      setProducts(res.data);
      setMeta({ page: res.page, pages: res.pages, total: res.total });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  }, [search, category, sort, page]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    productService.getCategories().then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    next.set('page', '1');
    setParams(next);
  };

  const goToPage = (p) => {
    const next = new URLSearchParams(params);
    next.set('page', p);
    setParams(next);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">
          {search ? `Results for "${search}"` : 'All Products'}
        </h1>
        <select
          value={sort}
          onChange={(e) => updateParam('sort', e.target.value)}
          className="input-field w-auto"
        >
          <option value="-createdAt">Newest</option>
          <option value="price">Price: Low to High</option>
          <option value="-price">Price: High to Low</option>
          <option value="-rating">Top Rated</option>
        </select>
      </div>

      <div className="mb-6">
        <CategoryFilter categories={categories} selected={category} onSelect={(c) => updateParam('category', c)} />
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorState message={error} onRetry={fetchProducts} />
      ) : products.length === 0 ? (
        <EmptyState
          icon={PackageSearch}
          title="No products found"
          description="Try adjusting your search or filters."
        />
      ) : (
        <>
          <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">{meta.total} products found</p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
          <Pagination page={meta.page} pages={meta.pages} onPageChange={goToPage} />
        </>
      )}
    </div>
  );
};

export default Products;
