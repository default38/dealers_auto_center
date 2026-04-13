import React, { useState, useMemo } from 'react';
import { Plus, SlidersHorizontal, AlertCircle, PackageSearch } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import HeroSection from '../components/Listing/HeroSection';
import CategoryBar from '../components/Listing/CategoryBar';
import ProductCard from '../components/Listing/ProductCard';
import SkeletonCard from '../components/Listing/SkeletonCard';
import PromotionCards from '../components/Listing/PromotionCards';

const ListingPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name-asc');
  
  const { products, loading, error, total, hasMore, loadMore } = useProducts(searchTerm, activeCategory, 8);

  const processedProducts = useMemo(() => {
    if (!products) return [];
    
    let result = [...products];

    switch (sortBy) {
      case 'name-asc': result.sort((a, b) => a.title.localeCompare(b.title)); break;
      case 'name-desc': result.sort((a, b) => b.title.localeCompare(a.title)); break;
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      default: break;
    }
    return result;
  }, [products, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10">
      <HeroSection searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <CategoryBar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 sm:pb-6 border-b border-brand-200">
        <div className="flex flex-col">
          <h2 className="text-[10px] sm:text-xs font-black text-brand-400 uppercase tracking-[0.2em] mb-0.5 sm:mb-1">Our Collection</h2>
          <div className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl font-black tracking-tighter text-brand-950">{total}</span>
            <span className="text-[10px] sm:text-xs font-bold text-brand-400 uppercase tracking-widest mt-0.5 sm:mt-1">Total Vehicles</span>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="relative group flex-1 sm:flex-none">
            <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-400" size={14} />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full sm:w-auto bg-white border border-brand-200 rounded px-10 py-2 sm:py-2.5 text-[10px] sm:text-xs font-black uppercase tracking-widest focus:outline-none focus:border-brand-950 transition-colors cursor-pointer"
            >
              <option value="name-asc">Alphabetical A-Z</option>
              <option value="name-desc">Alphabetical Z-A</option>
              <option value="price-asc">Price Ascending</option>
              <option value="price-desc">Price Descending</option>
            </select>
          </div>
        </div>
      </div>

      {error ? (
        <div className="flex flex-col items-center justify-center py-16 sm:py-24 bg-red-50/20 border border-red-100 rounded-lg">
          <AlertCircle size={24} className="text-red-500 mb-3" />
          <h3 className="text-xs font-black text-brand-900 uppercase tracking-widest">Connection Error</h3>
          <p className="text-[10px] font-bold text-brand-400 mt-1 mb-6 text-center px-4">{error}</p>
          <button className="premium-button-primary px-6 py-2.5 text-[10px]" onClick={() => window.location.reload()}>Try Again</button>
        </div>
      ) : processedProducts.length === 0 && !loading ? (
        <div className="flex flex-col items-center justify-center py-20 sm:py-32 bg-brand-50/30 rounded-lg border border-dashed border-brand-200">
          <PackageSearch size={32} className="mb-3 text-brand-200" />
          <p className="text-xs font-black text-brand-900 uppercase tracking-widest">No Results Found</p>
          <p className="text-[10px] font-medium text-brand-400 mt-1 italic">"Try adjusting your specified search."</p>
          <button 
            onClick={() => { setSearchTerm(''); setActiveCategory('all'); }}
            className="mt-6 text-[10px] font-black uppercase tracking-widest text-accent-600 hover:text-accent-700 transition-colors border-b border-accent-600 pb-0.5"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="space-y-10 sm:space-y-16">
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-6 sm:gap-y-10">
            {processedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            
            {loading && (
              [...Array(4)].map((_, i) => <SkeletonCard key={`load-${i}`} />)
            )}
          </div>

          <div className="flex flex-col items-center gap-4 sm:gap-6 pt-8 sm:pt-12 border-t border-brand-100">
            <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-brand-400">
              Showing <span className="text-brand-900">{processedProducts.length}</span> of <span className="text-brand-900">{total}</span> Vehicles
            </p>
            
            {hasMore && (
              <button
                onClick={loadMore}
                disabled={loading}
                className="group flex items-center gap-2 sm:gap-3 px-8 sm:px-12 py-3 sm:py-4 bg-brand-950 hover:bg-brand-800 text-white text-[10px] sm:text-xs font-black uppercase tracking-widest rounded-md transition-all disabled:opacity-50 shadow-lg shadow-brand-950/20"
              >
                {loading ? (
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Plus size={14} className="group-hover:rotate-90 transition-transform duration-300" />
                    Show More Vehicles
                  </>
                )}
              </button>
            )}
          </div>

          <PromotionCards />

          {!hasMore && products.length > 0 && (
            <div className="text-center py-6 sm:py-10">
              <div className="flex flex-col items-center">
                <div className="w-1 h-1 bg-brand-200 rounded-full mb-3 shadow-[0_0_10px_rgba(0,0,0,0.05)]" />
                <p className="text-[9px] sm:text-[10px] font-black text-brand-400 uppercase tracking-[0.4em]">
                  End of Collection
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ListingPage;
