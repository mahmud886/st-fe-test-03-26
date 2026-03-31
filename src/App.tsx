import { useEffect, useRef, useState } from 'react';
import { Pagination } from './components/Pagination';
import { ProductFilters } from './components/ProductFilters';
import { ProductGrid } from './components/ProductGrid';
import { ResultsMeta } from './components/ResultsMeta';
import { EmptyResultsPanel, ErrorPanel } from './components/StatusPanels';
import { api } from './services/api';
import type { Product } from './types/product';

const PAGE_SIZE = 10;

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories] = useState<string[]>(() => api.getCategories());
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const requestIdRef = useRef(0);
  const hasLoadedOnceRef = useRef(false);

  useEffect(() => {
    const debounceTimer = window.setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 350);

    return () => window.clearTimeout(debounceTimer);
  }, [searchInput]);

  useEffect(() => {
    const requestId = ++requestIdRef.current;

    const loadProducts = async () => {
      setError(null);

      if (!hasLoadedOnceRef.current) {
        setIsLoading(true);
      } else {
        setIsRefreshing(true);
      }

      try {
        const response = await api.fetchProducts({
          page,
          limit: PAGE_SIZE,
          category: category || undefined,
          search: search || undefined,
        });

        if (requestId !== requestIdRef.current) return;

        setProducts(response.data);
        setTotal(response.total);
        setTotalPages(response.totalPages);
        if (response.page !== page) {
          setPage(response.page);
        }
        hasLoadedOnceRef.current = true;
      } catch (fetchError) {
        if (requestId !== requestIdRef.current) return;

        setError(fetchError instanceof Error ? fetchError.message : 'Unexpected error while fetching products.');
      } finally {
        if (requestId === requestIdRef.current) {
          setIsLoading(false);
          setIsRefreshing(false);
        }
      }
    };

    void loadProducts();
  }, [page, category, search, retryCount]);

  const onCategoryChange = (value: string) => {
    setCategory(value);
    setPage(1);
  };

  const hasNoResults = !isLoading && !error && products.length === 0;
  const showResults = !error && (products.length > 0 || isLoading);

  return (
    <div className='app-shell'>
      {/* Header */}
      <header className='glass-panel app-header'>
        <h1>Premium Products</h1>
        <p>Browse our collection. Handling the flaky API gracefully is part of the challenge.</p>
      </header>

      {/* Controls */}
      <ProductFilters
        searchInput={searchInput}
        onSearchInputChange={setSearchInput}
        category={category}
        categories={categories}
        onCategoryChange={onCategoryChange}
      />

      {/* Main Content */}
      <main>
        {/* Error State */}
        {error ? <ErrorPanel message={error} onRetry={() => setRetryCount((current) => current + 1)} /> : null}

        {/* No Results State */}
        {hasNoResults ? <EmptyResultsPanel /> : null}

        {/* Results Section */}
        {showResults ? (
          <>
            {/* Results Meta */}
            <ResultsMeta
              page={page}
              totalPages={totalPages}
              total={total}
              isRefreshing={isRefreshing}
              isVisible={products.length > 0 && !isLoading}
            />

            {/* Product Grid */}
            <ProductGrid products={products} isLoading={isLoading || isRefreshing} pageSize={PAGE_SIZE} />

            {/* Pagination */}
            {products.length > 0 ? (
              <Pagination
                page={page}
                totalPages={totalPages}
                isDisabled={isRefreshing}
                onPrevious={() => setPage((current) => Math.max(1, current - 1))}
                onNext={() => setPage((current) => Math.min(totalPages, current + 1))}
              />
            ) : null}
          </>
        ) : null}
      </main>
    </div>
  );
}

export default App;
