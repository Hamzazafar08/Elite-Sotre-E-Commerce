import React, { useState } from 'react';
import { ProductFilters } from '../../types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { 
  Filter, 
  X, 
  ChevronDown, 
  ChevronUp
} from 'lucide-react';

interface FilterPanelProps {
  filters: ProductFilters;
  onFiltersChange: (filters: Partial<ProductFilters>) => void;
  onClearFilters: () => void;
  resultCount: number;
}

const CATEGORIES = [
  'All Categories',
  'Electronics',
  'Furniture',
  'Home & Garden',
  'Food & Beverage',
  'Clothing',
  'Sports',
  'Books',
];

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating_desc', label: 'Highest Rated' },
  { value: 'name_asc', label: 'Name: A to Z' },
  { value: 'name_desc', label: 'Name: Z to A' },
];

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  onFiltersChange,
  onClearFilters,
  resultCount,
}) => {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    sort: true,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const hasActiveFilters = !!(
    filters.category || 
    filters.minPrice || 
    filters.maxPrice || 
    filters.search
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          <h2 className="font-semibold text-gray-900 dark:text-white">Filters</h2>
        </div>
        
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onClearFilters}>
            <X className="w-4 h-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {/* Results Count */}
      <div className="text-sm text-gray-600 dark:text-gray-400 mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
        {resultCount} products found
      </div>

      {/* Sort */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('sort')}
          className="flex items-center justify-between w-full text-left mb-3"
        >
          <h3 className="font-medium text-gray-900 dark:text-white">Sort By</h3>
          {expandedSections.sort ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </button>
        
        {expandedSections.sort && (
          <select
            value={filters.sort || 'newest'}
            onChange={(e) => onFiltersChange({ sort: e.target.value as ProductFilters['sort'] })}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('category')}
          className="flex items-center justify-between w-full text-left mb-3"
        >
          <h3 className="font-medium text-gray-900 dark:text-white">Category</h3>
          {expandedSections.category ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </button>
        
        {expandedSections.category && (
          <div className="space-y-2">
            {CATEGORIES.map((category) => {
              const isActive = category === 'All Categories' 
                ? !filters.category 
                : filters.category === category;
                
              return (
                <label key={category} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    checked={isActive}
                    onChange={() => onFiltersChange({ 
                      category: category === 'All Categories' ? undefined : category 
                    })}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className={`text-sm ${
                    isActive 
                      ? 'text-blue-600 dark:text-blue-400 font-medium' 
                      : 'text-gray-700 dark:text-gray-300'
                  }`}>
                    {category}
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* Price Range Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('price')}
          className="flex items-center justify-between w-full text-left mb-3"
        >
          <h3 className="font-medium text-gray-900 dark:text-white">Price Range</h3>
          {expandedSections.price ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </button>
        
        {expandedSections.price && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Input
                type="number"
                placeholder="Min"
                value={filters.minPrice || ''}
                onChange={(e) => onFiltersChange({ 
                  minPrice: e.target.value ? Number(e.target.value) : undefined 
                })}
              />
              <Input
                type="number"
                placeholder="Max"
                value={filters.maxPrice || ''}
                onChange={(e) => onFiltersChange({ 
                  maxPrice: e.target.value ? Number(e.target.value) : undefined 
                })}
              />
            </div>
            
            {/* Quick Price Ranges */}
            <div className="space-y-2">
              <button
                onClick={() => onFiltersChange({ minPrice: undefined, maxPrice: 50 })}
                className="block text-left text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
              >
                Under $50
              </button>
              <button
                onClick={() => onFiltersChange({ minPrice: 50, maxPrice: 100 })}
                className="block text-left text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
              >
                $50 - $100
              </button>
              <button
                onClick={() => onFiltersChange({ minPrice: 100, maxPrice: 500 })}
                className="block text-left text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
              >
                $100 - $500
              </button>
              <button
                onClick={() => onFiltersChange({ minPrice: 500, maxPrice: undefined })}
                className="block text-left text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
              >
                Over $500
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};