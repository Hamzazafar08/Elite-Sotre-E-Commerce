import React from 'react';

export const ProductSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden animate-pulse">
      {/* Image Skeleton */}
      <div className="aspect-square bg-gray-200 dark:bg-gray-700" />
      
      {/* Content Skeleton */}
      <div className="p-4 space-y-3">
        {/* Rating */}
        <div className="flex space-x-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="w-4 h-4 bg-gray-200 dark:bg-gray-700 rounded" />
          ))}
        </div>
        
        {/* Title */}
        <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
        
        {/* Category */}
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
        
        {/* Price */}
        <div className="flex space-x-2">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-16" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-12" />
        </div>
        
        {/* Button */}
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-full mt-4" />
      </div>
    </div>
  );
};