import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGetProductsQuery } from '../store/services/productsApi';
import { ProductFilters } from '../types';
import { ProductGrid } from '../components/products/ProductGrid';
import { FilterPanel } from '../components/products/FilterPanel';
import { ProductSkeleton } from '../components/products/ProductSkeleton';
import { Sliders, X } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const HomePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  
  // Build filters from URL params
  const filters: ProductFilters = {
    search: searchParams.get('search') || undefined,
    category: searchParams.get('category') || undefined,
    minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined,
    maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
    sort: (searchParams.get('sort') as ProductFilters['sort']) || 'newest',
    page: Number(searchParams.get('page')) || 1,
    limit: 12,
  };

  const { data, isLoading, error } = useGetProductsQuery(filters);

  const updateFilters = (newFilters: Partial<ProductFilters>) => {
    const params = new URLSearchParams(searchParams);
    
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.set(key, value.toString());
      } else {
        params.delete(key);
      }
    });
    
    // Reset to page 1 when filters change (except when changing page)
    if (!newFilters.hasOwnProperty('page')) {
      params.delete('page');
    }
    
    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {filters.search ? `Search: "${filters.search}"` : 'All Products'}
          </h1>
          {data && (
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              {data.total} product{data.total !== 1 ? 's' : ''} found
            </p>
          )}
        </div>
        
        {/* Mobile Filter Button */}
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="lg:hidden"
        >
          <Sliders className="w-4 h-4 mr-2" />
          Filters
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filter Panel */}
        <aside 
          className={`lg:w-80 ${
            showFilters ? 'block' : 'hidden lg:block'
          }`}
        >
          {showFilters && (
            <div className="lg:hidden mb-4">
              <Button
                variant="ghost"
                onClick={() => setShowFilters(false)}
                className="w-full justify-between"
              >
                Close Filters
                <X className="w-4 h-4" />
              </Button>
            </div>
          )}
          
          <FilterPanel
            filters={filters}
            onFiltersChange={updateFilters}
            onClearFilters={clearFilters}
            resultCount={data?.total || 0}
          />
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {error ? (
            <div className="text-center py-12">
              <div className="text-red-600 dark:text-red-400">
                <p className="text-lg font-medium">Failed to load products</p>
                <p className="text-sm mt-1">Please try again later</p>
              </div>
            </div>
          ) : isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : data?.items && data.items.length > 0 ? (
            <ProductGrid
              products={data.items}
              pagination={{
                currentPage: data.page,
                totalPages: data.totalPages,
                hasMore: data.hasMore,
                onPageChange: (page) => updateFilters({ page }),
              }}
            />
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-500 dark:text-gray-400">
                <p className="text-lg font-medium">No products found</p>
                <p className="text-sm mt-1">Try adjusting your filters</p>
                {(filters.search || filters.category || filters.minPrice || filters.maxPrice) && (
                  <Button
                    variant="outline"
                    onClick={clearFilters}
                    className="mt-4"
                  >
                    Clear All Filters
                  </Button>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};