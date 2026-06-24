import Navbar from './components/Navbar.jsx';
import FilterBar from './components/FilterBar.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import Loader from './components/Loader.jsx';
import PaginationStatus from './components/PaginationStatus.jsx';
import { useProducts } from './hooks/useProducts.js';

const categories = ['all', 'electronics', 'fashion', 'books', 'home', 'sports', 'beauty', 'grocery'];

function App() {
  const { category, setCategory, products, nextCursor, hasMore, loading, error, loadMore } = useProducts();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-6 rounded-3xl border border-slate-800 bg-slate-900/85 p-6 shadow-soft backdrop-blur-xl">
          <h1 className="text-3xl font-semibold tracking-tight text-white">Browse products</h1>
          <p className="mt-2 max-w-2xl text-slate-400">
            Cursor pagination ensures consistent sorting and no duplicates even when products change.
          </p>

          <FilterBar categories={categories} value={category} onChange={setCategory} />
        </div>

        {error && (
          <div className="rounded-3xl border border-rose-500 bg-rose-500/10 p-4 text-rose-200">
            {error}
          </div>
        )}

        <ProductGrid products={products} loading={loading} />

        <div className="mt-8 flex flex-col items-center gap-4 text-center">
          {loading && <Loader />}
          {!loading && products.length === 0 && (
            <div className="rounded-3xl border border-slate-800 bg-slate-900/90 px-6 py-10 text-slate-400">
              No products matched your filter.
            </div>
          )}

          <PaginationStatus loaded={products.length} hasMore={hasMore} />

          {hasMore && !loading && (
            <button
              onClick={loadMore}
              className="rounded-2xl bg-slate-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-600"
            >
              Load more
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
