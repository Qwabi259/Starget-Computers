import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Product, Category, PRODUCT_CONDITIONS } from '../lib/types';
import ProductCard from '../components/ProductCard';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const categorySlug = searchParams.get('category') || '';
  const searchQuery = searchParams.get('search') || '';
  const condition = searchParams.get('condition') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const featured = searchParams.get('featured') || '';
  const sort = searchParams.get('sort') || 'newest';

  useEffect(() => {
    supabase.from('categories').select('*').order('display_order').then(res => setCategories(res.data || []));
  }, []);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      let query = supabase.from('products').select('*, category:categories(*)');

      if (categorySlug) {
        const cat = categories.find(c => c.slug === categorySlug);
        if (cat) query = query.eq('category_id', cat.id);
      }
      if (condition) query = query.eq('condition', condition);
      if (featured === 'true') query = query.eq('is_featured', true);
      if (minPrice) query = query.gte('price', Number(minPrice));
      if (maxPrice) query = query.lte('price', Number(maxPrice));

      if (searchQuery) {
        query = query.or(`name.ilike.%${searchQuery}%,brand.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`);
      }

      if (sort === 'newest') query = query.order('created_at', { ascending: false });
      else if (sort === 'price_low') query = query.order('price', { ascending: true });
      else if (sort === 'price_high') query = query.order('price', { ascending: false });

      const { data } = await query;
      setProducts(data || []);
      setLoading(false);
    }
    if (categories.length > 0 || !categorySlug) fetchProducts();
  }, [categorySlug, searchQuery, condition, minPrice, maxPrice, featured, sort, categories]);

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    setSearchParams(params);
  };

  const clearFilters = () => setSearchParams({});

  const activeFilterCount = [categorySlug, condition, minPrice, maxPrice, featured].filter(Boolean).length;

  const currentCategoryName = categories.find(c => c.slug === categorySlug)?.name || '';

  return (
    <div className="min-h-screen pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            {currentCategoryName || (searchQuery ? `Results for "${searchQuery}"` : 'All Products')}
          </h1>
          <p className="text-sm text-gray-500 mt-1">{products.length} products found</p>
        </div>

        <div className="flex gap-6">
          {/* Desktop Filters Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <FilterPanel
              categories={categories}
              categorySlug={categorySlug}
              condition={condition}
              minPrice={minPrice}
              maxPrice={maxPrice}
              sort={sort}
              updateFilter={updateFilter}
              clearFilters={clearFilters}
              activeFilterCount={activeFilterCount}
            />
          </aside>

          {/* Main content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-4 gap-3">
              <button
                onClick={() => setShowFilters(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50"
              >
                <SlidersHorizontal size={16} /> Filters
                {activeFilterCount > 0 && (
                  <span className="bg-primary-600 text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center">{activeFilterCount}</span>
                )}
              </button>

              <div className="flex items-center gap-2 ml-auto">
                <select
                  value={sort}
                  onChange={e => updateFilter('sort', e.target.value)}
                  className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="newest">Newest First</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Active filters */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {categorySlug && (
                  <span className="inline-flex items-center gap-1 bg-primary-50 text-primary-600 text-xs font-medium px-3 py-1 rounded-full">
                    {currentCategoryName}
                    <button onClick={() => updateFilter('category', '')}><X size={12} /></button>
                  </span>
                )}
                {condition && (
                  <span className="inline-flex items-center gap-1 bg-primary-50 text-primary-600 text-xs font-medium px-3 py-1 rounded-full">
                    {condition}
                    <button onClick={() => updateFilter('condition', '')}><X size={12} /></button>
                  </span>
                )}
                {featured && (
                  <span className="inline-flex items-center gap-1 bg-primary-50 text-primary-600 text-xs font-medium px-3 py-1 rounded-full">
                    Featured
                    <button onClick={() => updateFilter('featured', '')}><X size={12} /></button>
                  </span>
                )}
                <button onClick={clearFilters} className="text-xs text-gray-500 hover:text-error-500">Clear All</button>
              </div>
            )}

            {/* Products grid */}
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl overflow-hidden">
                    <div className="aspect-[4/3] skeleton" />
                    <div className="p-3 space-y-2">
                      <div className="h-4 skeleton rounded" />
                      <div className="h-6 skeleton rounded w-2/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-16">
                <Search size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No products found</h3>
                <p className="text-sm text-gray-400 mb-4">Try adjusting your filters or search terms</p>
                <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {products.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-full bg-white overflow-y-auto animate-slide-in-right">
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="font-semibold">Filters</h2>
              <button onClick={() => setShowFilters(false)}><X size={20} /></button>
            </div>
            <div className="p-4">
              <FilterPanel
                categories={categories}
                categorySlug={categorySlug}
                condition={condition}
                minPrice={minPrice}
                maxPrice={maxPrice}
                sort={sort}
                updateFilter={updateFilter}
                clearFilters={clearFilters}
                activeFilterCount={activeFilterCount}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterPanel({
  categories, categorySlug, condition, minPrice, maxPrice, sort, updateFilter, clearFilters, activeFilterCount
}: {
  categories: Category[];
  categorySlug: string;
  condition: string;
  minPrice: string;
  maxPrice: string;
  sort: string;
  updateFilter: (k: string, v: string) => void;
  clearFilters: () => void;
  activeFilterCount: number;
}) {
  return (
    <div className="space-y-6">
      {activeFilterCount > 0 && (
        <button onClick={clearFilters} className="text-xs text-primary-600 font-medium hover:underline">
          Clear All Filters ({activeFilterCount})
        </button>
      )}

      {/* Category */}
      <div>
        <h3 className="font-semibold text-sm text-gray-900 mb-3">Category</h3>
        <div className="space-y-1">
          <button
            onClick={() => updateFilter('category', '')}
            className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${!categorySlug ? 'bg-primary-50 text-primary-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            All Categories
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => updateFilter('category', cat.slug)}
              className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${categorySlug === cat.slug ? 'bg-primary-50 text-primary-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Condition */}
      <div>
        <h3 className="font-semibold text-sm text-gray-900 mb-3">Condition</h3>
        <div className="space-y-1">
          <button
            onClick={() => updateFilter('condition', '')}
            className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${!condition ? 'bg-primary-50 text-primary-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            All Conditions
          </button>
          {PRODUCT_CONDITIONS.map(c => (
            <button
              key={c}
              onClick={() => updateFilter('condition', c)}
              className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${condition === c ? 'bg-primary-50 text-primary-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-semibold text-sm text-gray-900 mb-3">Price Range (GHS)</h3>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={e => updateFilter('minPrice', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={e => updateFilter('maxPrice', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      {/* Sort */}
      <div>
        <h3 className="font-semibold text-sm text-gray-900 mb-3">Sort By</h3>
        <select
          value={sort}
          onChange={e => updateFilter('sort', e.target.value)}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="newest">Newest First</option>
          <option value="price_low">Price: Low to High</option>
          <option value="price_high">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
}
